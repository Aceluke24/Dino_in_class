-- Seed 4 users (run after schema.sql)
INSERT INTO users (email, name) VALUES
  ('alice@example.com', 'Alice'),
  ('bob@example.com', 'Bob'),
  ('carol@example.com', 'Carol'),
  ('dave@example.com', 'Dave');

-- Seed 4 campers (roster)
INSERT INTO campers (name, username, emoji) VALUES
  ('Maya Johnson', 'VelociMaya', '🦕'),
  ('Liam Chen', 'TriceraLiam', '🦖'),
  ('Sofia Ramirez', 'StegoSofia', '🦴'),
  ('Noah Williams', 'RexNoah', '🌋');
