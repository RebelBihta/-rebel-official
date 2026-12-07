import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const sql = readFileSync(new URL("../migrations/0001_core.sql", import.meta.url), "utf8");
const db = new DatabaseSync(":memory:");
db.exec("PRAGMA foreign_keys = ON");
db.exec(sql);

const expected = [
  "users", "passkey_credentials", "recovery_codes", "devices", "sessions",
  "conversations", "conversation_members", "messages", "message_receipts",
  "message_reactions", "user_blocks", "abuse_reports", "media_assets",
  "statuses", "push_subscriptions", "user_audit_events",
];
const tables = new Set(db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map((row) => row.name));
const missing = expected.filter((name) => !tables.has(name));
if (missing.length) throw new Error("Missing schema tables: " + missing.join(", "));

const now = Math.floor(Date.now() / 1000);
db.prepare("INSERT INTO users (id,username,display_name,created_at,updated_at) VALUES (?,?,?,?,?)")
  .run("user-test-1", "rebel_test", "REBEL Test", now, now);
db.prepare("INSERT INTO passkey_credentials (credential_id,user_id,webauthn_user_id,public_key,sign_count,transports_json,created_at) VALUES (?,?,?,?,?,?,?)")
  .run("credential-test-1", "user-test-1", "webauthn-test-1", new Uint8Array([1, 2, 3]), 0, "[]", now);
db.prepare("INSERT INTO conversations (id,kind,created_by,created_at,updated_at) VALUES (?,?,?,?,?)")
  .run("conversation-test-1", "direct", "user-test-1", now, now);
db.prepare("INSERT INTO conversation_members (conversation_id,user_id,role,joined_at) VALUES (?,?,?,?)")
  .run("conversation-test-1", "user-test-1", "owner", now);
db.prepare("INSERT INTO messages (id,conversation_id,sender_id,client_message_id,payload_ciphertext,payload_nonce,crypto_version,created_at) VALUES (?,?,?,?,?,?,?,?)")
  .run("message-test-1", "conversation-test-1", "user-test-1", "client-test-1", new Uint8Array([9, 8, 7]), new Uint8Array(12), "test-envelope-v1", now);

const foreignKeyErrors = db.prepare("PRAGMA foreign_key_check").all();
if (foreignKeyErrors.length) throw new Error("Foreign key violations detected");
const messageCount = db.prepare("SELECT count(*) AS count FROM messages").get().count;
if (messageCount !== 1) throw new Error("Message schema smoke test failed");
db.prepare("DELETE FROM conversations WHERE id=?").run("conversation-test-1");
db.prepare("DELETE FROM users WHERE id=?").run("user-test-1");
const cascaded = db.prepare("SELECT count(*) AS count FROM passkey_credentials").get().count;
if (cascaded !== 0) throw new Error("User deletion did not cascade to passkeys");

console.log("REBEL CONNECT D1 schema validated: " + expected.length + " tables, constraints, foreign keys and cascade behavior.");
db.close();
