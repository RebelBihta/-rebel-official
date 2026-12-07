import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const migration1 = readFileSync(new URL("../migrations/0001_core.sql", import.meta.url), "utf8");
const migration2 = readFileSync(new URL("../migrations/0002_device_credentials.sql", import.meta.url), "utf8");
const migration3 = readFileSync(new URL("../migrations/0003_session_step_up.sql", import.meta.url), "utf8");
const db = new DatabaseSync(":memory:");
db.exec("PRAGMA foreign_keys = ON");
db.exec(migration1);
db.exec(migration2);
db.exec(migration3);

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

const sessionColumns = new Set(db.prepare("PRAGMA table_info(sessions)").all().map((row) => row.name));
if (!sessionColumns.has("reauthenticated_at")) throw new Error("Session step-up migration was not applied");
const deviceId = "device-test-1";
db.prepare("INSERT INTO devices (id,user_id,label,platform,credential_id,created_at,last_seen_at) VALUES (?,?,?,?,?,?,?)")
  .run(deviceId, "user-test-1", "Test Android", "android", "credential-test-1", now, now);
db.prepare("INSERT INTO recovery_codes (id,user_id,code_hash,created_at) VALUES (?,?,?,?)")
  .run("recovery-test-1", "user-test-1", new Uint8Array([4, 5, 6]), now);
const linked = db.prepare("SELECT credential_id FROM devices WHERE id=?").get(deviceId).credential_id;
if (linked !== "credential-test-1") throw new Error("Device/passkey association failed");
const sessionId = "session-test-1";
db.prepare("INSERT INTO sessions (id,user_id,device_id,token_hash,created_at,expires_at,last_seen_at,reauthenticated_at) VALUES (?,?,?,?,?,?,?,?)")
  .run(sessionId, "user-test-1", deviceId, new Uint8Array([1, 1, 1]), now, now + 3600, now, now);
const consumedRecovery = db.prepare("UPDATE recovery_codes SET used_at=? WHERE id=? AND used_at IS NULL RETURNING id").get(now, "recovery-test-1");
if (!consumedRecovery) throw new Error("Recovery code was not consumed");
const replayRecovery = db.prepare("UPDATE recovery_codes SET used_at=? WHERE id=? AND used_at IS NULL RETURNING id").get(now, "recovery-test-1");
if (replayRecovery) throw new Error("Recovery code replay was not rejected");
const lastPasskeyDelete = db.prepare("DELETE FROM passkey_credentials WHERE credential_id=? AND user_id=? AND (SELECT count(*) FROM passkey_credentials WHERE user_id=?)>1 RETURNING credential_id")
  .get("credential-test-1", "user-test-1", "user-test-1");
if (lastPasskeyDelete) throw new Error("The last passkey must not be removable");
const foreignKeyErrors = db.prepare("PRAGMA foreign_key_check").all();
if (foreignKeyErrors.length) throw new Error("Foreign key violations detected");
const messageCount = db.prepare("SELECT count(*) AS count FROM messages").get().count;
if (messageCount !== 1) throw new Error("Message schema smoke test failed");
db.prepare("DELETE FROM conversations WHERE id=?").run("conversation-test-1");
db.prepare("DELETE FROM users WHERE id=?").run("user-test-1");
const cascaded = db.prepare("SELECT count(*) AS count FROM passkey_credentials").get().count;
const devicesAfterDelete = db.prepare("SELECT count(*) AS count FROM devices").get().count;
const recoveryAfterDelete = db.prepare("SELECT count(*) AS count FROM recovery_codes").get().count;
if (cascaded !== 0 || devicesAfterDelete !== 0 || recoveryAfterDelete !== 0) throw new Error("User deletion did not cascade to account security records");

console.log("REBEL CONNECT D1 schema validated: " + expected.length + " tables, migrations 0001-0002, constraints, foreign keys, passkey/device links and cascade behavior.");
db.close();
