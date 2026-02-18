-- Create users table for Dino Camp Roster
CREATE TABLE IF NOT EXISTS users (
  id         SERIAL PRIMARY KEY,
  email      VARCHAR(255) NOT NULL UNIQUE,
  name       VARCHAR(255) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Campers (roster) for the frontend
CREATE TABLE IF NOT EXISTS campers (
  id       SERIAL PRIMARY KEY,
  name     VARCHAR(255) NOT NULL,
  username VARCHAR(255) NOT NULL,
  emoji    VARCHAR(20)  NOT NULL
);
