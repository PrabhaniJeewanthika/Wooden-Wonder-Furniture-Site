<?php
// backend/User.php
require_once __DIR__ . '/Database.php';

class User {
    public static function findByEmail(string $email): ?array {
        $pdo = Database::conn();
        $stmt = $pdo->prepare("SELECT * FROM users WHERE lower(email) = lower(?)");
        $stmt->execute([$email]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    // Returns the new account's id, or null if the email is taken.
    public static function create(string $name, string $email, string $password): ?int {
        $pdo = Database::conn();

        // enforce uniqueness at app-level (table also has UNIQUE constraint)
        if (self::findByEmail($email)) {
            return null; // email taken
        }

        $hash = password_hash($password, PASSWORD_DEFAULT);
        $stmt = $pdo->prepare("INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?) RETURNING id");
        try {
            $stmt->execute([$name, $email, $hash]);
            return (int) $stmt->fetchColumn();
        } catch (PDOException $e) {
            if ($e->getCode() === '23505') return null; // same email signed up at the same moment
            throw $e;
        }
    }

    public static function verify(string $email, string $password): ?array {
        $user = self::findByEmail($email);
        if (!$user) return null;

        if (password_verify($password, $user['password_hash'])) {
            return $user;
        }
        return null;
    }
}
