<?php
// backend/User.php
require_once __DIR__ . '/Database.php';

class User {
    public static function findByEmail(string $email): ?array {
        $pdo = Database::conn();
        $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
        $stmt->execute([$email]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    public static function create(string $name, string $email, string $password): bool {
        $pdo = Database::conn();

        // enforce uniqueness at app-level (table also has UNIQUE constraint)
        if (self::findByEmail($email)) {
            return false; // email taken
        }

        $hash = password_hash($password, PASSWORD_DEFAULT);
        $stmt = $pdo->prepare("INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)");
        try {
            return $stmt->execute([$name, $email, $hash]);
        } catch (PDOException $e) {
            if ($e->getCode() === '23000') return false; // same email signed up at the same moment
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
