<?php
// signup.php
session_start();
require_once __DIR__ . '/backend/User.php';
require_once __DIR__ . '/backend/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    // Direct access fallback
    header('Location: ' . BASE_URL . '/signup.html');
    exit;
}

$name     = trim($_POST['name'] ?? '');
$email    = trim($_POST['email'] ?? '');
$password = $_POST['password'] ?? '';
$confirm  = $_POST['confirm'] ?? '';
$terms    = isset($_POST['terms']);

$errors = [];

// Basic validation
if ($name === '')                 $errors[] = 'Name is required.';
if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Valid email is required.';
if (strlen($password) < 8)        $errors[] = 'Password must be at least 8 characters.';
if ($password !== $confirm)       $errors[] = 'Passwords do not match.';
if (!$terms)                      $errors[] = 'You must agree to the Terms & Privacy Policy.';

if (!empty($errors)) {
    $_SESSION['flash_errors'] = $errors;
    $_SESSION['flash_old'] = ['name' => $name, 'email' => $email];
    header('Location: ' . BASE_URL . '/signup.html');
    exit;
}

// Create user
$ok = User::create($name, $email, $password);
if (!$ok) {
    $_SESSION['flash_errors'] = ['This email is already registered.'];
    $_SESSION['flash_old'] = ['name' => $name, 'email' => $email];
    header('Location: ' . BASE_URL . '/signup.html');
    exit;
}

// Auto login after signup (optional)
$_SESSION['user'] = ['id' => Database::conn()->lastInsertId(), 'name' => $name, 'email' => $email];

$_SESSION['flash_success'] = 'Account created successfully. Welcome!';
header('Location: ' . BASE_URL . '/index.html');
exit;
