-- Creates the database and table that sign up and sign in need.
-- Import once: phpMyAdmin > Import > choose this file > Import.
-- Safe to run again: it never deletes existing accounts.

CREATE DATABASE IF NOT EXISTS wooden_wonder
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE wooden_wonder;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
