CREATE TABLE IF NOT EXISTS resonance_users (
  id uuid PRIMARY KEY,
  handle text NOT NULL UNIQUE,
  display_name text NOT NULL,
  password_hash text NOT NULL,
  recovery_hash text NOT NULL,
  snapshot jsonb,
  revision integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS resonance_sessions (
  token_hash text PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES resonance_users(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS resonance_sessions_user ON resonance_sessions(user_id);
CREATE TABLE IF NOT EXISTS resonance_rate (
  k text PRIMARY KEY,
  count integer NOT NULL,
  expires_at timestamptz NOT NULL
);