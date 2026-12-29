-- Scorer links. The link itself is never stored, only its fingerprint.
CREATE TABLE IF NOT EXISTS links (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  league TEXT NOT NULL,
  scorer TEXT NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  created_at INTEGER NOT NULL,
  off_at INTEGER
);

-- Every game ever sent. Nothing is deleted.
-- waiting: to approve. live: on the Hub. old: was on the Hub before a correction.
-- replaced: the scorer sent a newer version first. dismissed: turned down.
CREATE TABLE IF NOT EXISTS games (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  league TEXT NOT NULL,
  game_key TEXT NOT NULL,
  device_game TEXT NOT NULL,
  link_id INTEGER NOT NULL REFERENCES links(id),
  body TEXT NOT NULL,
  body_hash TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('waiting','live','old','replaced','dismissed')),
  sent_at INTEGER NOT NULL,
  decided_at INTEGER,
  previous_id INTEGER
);
CREATE UNIQUE INDEX IF NOT EXISTS one_live ON games(league, game_key) WHERE status = 'live';
CREATE UNIQUE INDEX IF NOT EXISTS one_waiting ON games(league, device_game) WHERE status = 'waiting';
CREATE INDEX IF NOT EXISTS by_status ON games(status, league);
CREATE INDEX IF NOT EXISTS by_device ON games(league, device_game, id);
CREATE INDEX IF NOT EXISTS by_link ON games(link_id, sent_at);

-- League setup forms. Each send adds a row, so an earlier version is never lost. form_id is a
-- long random code made on the commissioner's phone. It lets that phone update its own form.
CREATE TABLE IF NOT EXISTS setups (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  form_id TEXT NOT NULL,
  body TEXT NOT NULL,
  sent_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS setups_by_form ON setups(form_id, id);

-- Photos and files added to a setup form, 1.5 MB each at most.
CREATE TABLE IF NOT EXISTS setup_files (
  id TEXT PRIMARY KEY,
  form_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  size INTEGER NOT NULL,
  data BLOB NOT NULL,
  added_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS setup_files_by_form ON setup_files(form_id);
CREATE INDEX IF NOT EXISTS setup_files_by_time ON setup_files(added_at);
