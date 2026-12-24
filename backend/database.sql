-- Creates the table that sign up and sign in need (PostgreSQL).
-- 1. In pgAdmin, create a database named wooden_wonder.
-- 2. Open the Query Tool on that database, open this file and run it.
-- Safe to run again: it never deletes existing accounts.

CREATE TABLE IF NOT EXISTS users (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(190) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- One account per email, whether typed in capitals or not
CREATE UNIQUE INDEX IF NOT EXISTS users_email_key ON users (lower(email));
