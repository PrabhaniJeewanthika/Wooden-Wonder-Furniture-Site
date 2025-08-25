<?php
// signin.php
session_start();
require_once __DIR__ . '/backend/User.php';
require_once __DIR__ . '/backend/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ' . BASE_URL . '/signin.html');
    exit;
}

$email    = trim($_POST['email'] ?? '');
$password = $_POST['password'] ?? '';

$errors = [];

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Valid email is required.';
if ($password === '') $errors[] = 'Password is required.';

if (!empty($errors)) {
    $_SESSION['flash_errors'] = $errors;
    $_SESSION['flash_old'] = ['email' => $email];
    header('Location: ' . BASE_URL . '/signin.html');
    exit;
}

$user = User::verify($email, $password);
if (!$user) {
    $_SESSION['flash_errors'] = ['Invalid email or password.'];
    $_SESSION['flash_old'] = ['email' => $email];
    header('Location: ' . BASE_URL . '/signin.html');
    exit;
}

// success -> create session
$_SESSION['user'] = [
    'id'    => $user['id'],
    'name'  => $user['name'],
    'email' => $user['email'],
];

$_SESSION['flash_success'] = 'Signed in successfully. Welcome back!';
header('Location: ' . BASE_URL . '/index.html');
exit;
