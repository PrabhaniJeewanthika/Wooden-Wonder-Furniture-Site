<?php
// signup.php
require_once __DIR__ . '/backend/session.php';
require_once __DIR__ . '/backend/User.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') redirect('signup.html');

$name     = trim($_POST['name'] ?? '');
$email    = trim($_POST['email'] ?? '');
$password = $_POST['password'] ?? '';
$confirm  = $_POST['confirm'] ?? '';
$old      = ['name' => $name, 'email' => $email];

$errors = [];
if ($name === '')                $errors[] = 'Enter your name.';
if (mb_strlen($name) > 100)      $errors[] = 'Use a name of 100 characters or fewer.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 190) $errors[] = 'Enter a full email address, such as name@example.com.';
if (strlen($password) < 8)       $errors[] = 'Use a password of at least 8 characters.';
if ($password !== $confirm)      $errors[] = 'The two passwords are different. Type them again.';
if (!isset($_POST['terms']))     $errors[] = 'Agree to the Terms & Privacy Policy to create an account.';
if ($errors) back_with_errors('signup.html', $errors, $old);

try {
    $created = User::create($name, $email, $password);
    $id = (int) Database::conn()->lastInsertId();
} catch (PDOException $e) {
    error_log($e->getMessage());
    back_with_errors('signup.html', [DATABASE_ERROR], $old);
}
if (!$created) back_with_errors('signup.html', ['This email already has an account. Sign in instead.'], $old);

sign_in($id, $name, $email);
redirect('index.html');
