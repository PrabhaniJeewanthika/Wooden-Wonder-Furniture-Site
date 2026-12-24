<?php
// backend/session.php
require_once __DIR__ . '/config.php';

session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax']);
session_start();

function redirect(string $page): void {
    header('Location: ' . BASE_URL . '/' . $page);
    exit;
}

// Go back to the form. account.js shows the errors and refills the fields.
function back_with_errors(string $page, array $errors, array $old): void {
    $_SESSION['flash_errors'] = $errors;
    $_SESSION['flash_old'] = $old;
    redirect($page);
}

function sign_in(int $id, string $name, string $email): void {
    session_regenerate_id(true); // new session id, so an old one cannot be reused
    $_SESSION['user'] = ['id' => $id, 'name' => $name, 'email' => $email];
}

const DATABASE_ERROR = 'We cannot reach your account right now. Try again in a few minutes.';
