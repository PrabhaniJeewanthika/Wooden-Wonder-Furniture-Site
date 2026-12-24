<?php
// signin.php
require_once __DIR__ . '/backend/session.php';
require_once __DIR__ . '/backend/User.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') redirect('signin.html');

$email    = trim($_POST['email'] ?? '');
$password = $_POST['password'] ?? '';
$old      = ['email' => $email];

$errors = [];
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Enter a full email address, such as name@example.com.';
if ($password === '') $errors[] = 'Enter your password.';
if ($errors) back_with_errors('signin.html', $errors, $old);

try {
    $user = User::verify($email, $password);
} catch (PDOException $e) {
    error_log($e->getMessage());
    back_with_errors('signin.html', [DATABASE_ERROR], $old);
}
if (!$user) back_with_errors('signin.html', ['That email and password do not match an account. Check both and try again.'], $old);

sign_in((int) $user['id'], $user['name'], $user['email']);
redirect('index.html');
