-- REBEL CONNECT core schema, migration 0001.
-- SQLite / Cloudflare D1. This migration stores only opaque message payloads.
-- Do not accept plaintext message bodies from clients.

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY NOT NULL,
  username TEXT NOT NULL COLLATE NOCASE UNIQUE,
  display_name TEXT NOT NULL,
  avatar_object_key TEXT,
  phone_e164 TEXT,
  phone_verified_at INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  disabled_at INTEGER,
  CHECK(length(username) BETWEEN 3 AND 24),
  CHECK(length(display_name) BETWEEN 1 AND 48),
  CHECK(phone_e164 IS NULL OR length(phone_e164) BETWEEN 8 AND 16)
);

CREATE TABLE IF NOT EXISTS passkey_credentials (
  credential_id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  webauthn_user_id TEXT NOT NULL,
  public_key BLOB NOT NULL,
  sign_count INTEGER NOT NULL DEFAULT 0 CHECK(sign_count >= 0),
  transports_json TEXT NOT NULL DEFAULT '[]',
  aaguid TEXT,
  created_at INTEGER NOT NULL,
  last_used_at INTEGER,
  UNIQUE(user_id, credential_id)
);
CREATE INDEX IF NOT EXISTS passkey_credentials_user_idx ON passkey_credentials(user_id);
CREATE UNIQUE INDEX IF NOT EXISTS passkey_credentials_webauthn_user_idx ON passkey_credentials(webauthn_user_id, credential_id);

CREATE TABLE IF NOT EXISTS recovery_codes (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  code_hash BLOB NOT NULL,
  created_at INTEGER NOT NULL,
  used_at INTEGER
);
CREATE INDEX IF NOT EXISTS recovery_codes_user_idx ON recovery_codes(user_id, used_at);

CREATE TABLE IF NOT EXISTS devices (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  platform TEXT NOT NULL CHECK(platform IN ('web','android')),
  created_at INTEGER NOT NULL,
  last_seen_at INTEGER NOT NULL,
  revoked_at INTEGER
);
CREATE INDEX IF NOT EXISTS devices_user_idx ON devices(user_id, revoked_at);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  device_id TEXT REFERENCES devices(id) ON DELETE SET NULL,
  token_hash BLOB NOT NULL UNIQUE,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  last_seen_at INTEGER NOT NULL,
  revoked_at INTEGER
);
CREATE INDEX IF NOT EXISTS sessions_user_active_idx ON sessions(user_id, expires_at) WHERE revoked_at IS NULL;

CREATE TABLE IF NOT EXISTS conversations (
  id TEXT PRIMARY KEY NOT NULL,
  kind TEXT NOT NULL CHECK(kind IN ('direct','group')),
  title TEXT,
  created_by TEXT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  last_message_at INTEGER
);
CREATE INDEX IF NOT EXISTS conversations_recent_idx ON conversations(last_message_at DESC);

CREATE TABLE IF NOT EXISTS conversation_members (
  conversation_id TEXT NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'member' CHECK(role IN ('owner','admin','member')),
  joined_at INTEGER NOT NULL,
  left_at INTEGER,
  muted_until INTEGER,
  PRIMARY KEY(conversation_id, user_id)
);
CREATE INDEX IF NOT EXISTS conversation_members_user_idx ON conversation_members(user_id, left_at);

CREATE TABLE IF NOT EXISTS messages (
  id TEXT PRIMARY KEY NOT NULL,
  conversation_id TEXT NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id TEXT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  client_message_id TEXT NOT NULL,
  payload_ciphertext BLOB NOT NULL,
  payload_nonce BLOB NOT NULL,
  crypto_version TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  edited_at INTEGER,
  deleted_at INTEGER,
  UNIQUE(sender_id, client_message_id),
  CHECK(length(payload_ciphertext) BETWEEN 1 AND 65536),
  CHECK(length(payload_nonce) BETWEEN 8 AND 32),
  CHECK(length(crypto_version) BETWEEN 1 AND 32)
);
CREATE INDEX IF NOT EXISTS messages_conversation_page_idx ON messages(conversation_id, created_at DESC, id DESC);
CREATE INDEX IF NOT EXISTS messages_sender_idx ON messages(sender_id, created_at DESC);

CREATE TABLE IF NOT EXISTS message_receipts (
  message_id TEXT NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  delivered_at INTEGER,
  read_at INTEGER,
  PRIMARY KEY(message_id, user_id)
);
CREATE INDEX IF NOT EXISTS message_receipts_user_idx ON message_receipts(user_id, read_at);

CREATE TABLE IF NOT EXISTS message_reactions (
  message_id TEXT NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reaction_code TEXT NOT NULL CHECK(length(reaction_code) BETWEEN 1 AND 32),
  created_at INTEGER NOT NULL,
  PRIMARY KEY(message_id, user_id, reaction_code)
);

CREATE TABLE IF NOT EXISTS user_blocks (
  blocker_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  blocked_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at INTEGER NOT NULL,
  PRIMARY KEY(blocker_id, blocked_id),
  CHECK(blocker_id <> blocked_id)
);

CREATE TABLE IF NOT EXISTS abuse_reports (
  id TEXT PRIMARY KEY NOT NULL,
  reporter_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reported_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  conversation_id TEXT REFERENCES conversations(id) ON DELETE SET NULL,
  category TEXT NOT NULL CHECK(category IN ('spam','harassment','impersonation','other')),
  details_ciphertext BLOB,
  created_at INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','reviewing','closed'))
);
CREATE INDEX IF NOT EXISTS abuse_reports_status_idx ON abuse_reports(status, created_at);

CREATE TABLE IF NOT EXISTS media_assets (
  id TEXT PRIMARY KEY NOT NULL,
  owner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  conversation_id TEXT REFERENCES conversations(id) ON DELETE CASCADE,
  message_id TEXT REFERENCES messages(id) ON DELETE CASCADE,
  object_key TEXT NOT NULL UNIQUE,
  media_kind TEXT NOT NULL CHECK(media_kind IN ('image','audio','video','file')),
  mime_type TEXT NOT NULL,
  byte_size INTEGER NOT NULL CHECK(byte_size > 0 AND byte_size <= 26214400),
  created_at INTEGER NOT NULL,
  expires_at INTEGER,
  deleted_at INTEGER
);
CREATE INDEX IF NOT EXISTS media_owner_idx ON media_assets(owner_id, created_at DESC);
CREATE INDEX IF NOT EXISTS media_conversation_idx ON media_assets(conversation_id, created_at DESC);

CREATE TABLE IF NOT EXISTS statuses (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  payload_ciphertext BLOB NOT NULL,
  payload_nonce BLOB NOT NULL,
  media_id TEXT REFERENCES media_assets(id) ON DELETE SET NULL,
  audience TEXT NOT NULL CHECK(audience IN ('contacts','selected','except')),
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  deleted_at INTEGER
);
CREATE INDEX IF NOT EXISTS statuses_expiry_idx ON statuses(expires_at) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS statuses_user_idx ON statuses(user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS push_subscriptions (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  endpoint_hash BLOB NOT NULL UNIQUE,
  subscription_ciphertext BLOB NOT NULL,
  created_at INTEGER NOT NULL,
  last_used_at INTEGER
);
CREATE INDEX IF NOT EXISTS push_subscriptions_user_idx ON push_subscriptions(user_id);

CREATE TABLE IF NOT EXISTS user_audit_events (
  id TEXT PRIMARY KEY NOT NULL,
  user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  event_type TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  metadata_json TEXT NOT NULL DEFAULT '{}'
);
CREATE INDEX IF NOT EXISTS user_audit_events_created_idx ON user_audit_events(created_at);

PRAGMA user_version = 1;
