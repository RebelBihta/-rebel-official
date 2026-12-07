-- REBEL CONNECT account/device management migration 0002.
-- Link registered passkeys to the device records created by successful sign-in.
ALTER TABLE devices ADD COLUMN credential_id TEXT REFERENCES passkey_credentials(credential_id) ON DELETE SET NULL;
CREATE UNIQUE INDEX IF NOT EXISTS devices_user_credential_active_idx
  ON devices(user_id, credential_id)
  WHERE credential_id IS NOT NULL AND revoked_at IS NULL;
CREATE INDEX IF NOT EXISTS sessions_device_active_idx
  ON sessions(device_id, expires_at)
  WHERE revoked_at IS NULL;
