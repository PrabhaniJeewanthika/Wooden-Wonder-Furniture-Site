<?php
// account.php: tells account.js who is signed in, and passes on form errors once.
require_once __DIR__ . '/backend/session.php';

header('Content-Type: application/json');
echo json_encode([
    'name'   => $_SESSION['user']['name'] ?? null,
    'errors' => $_SESSION['flash_errors'] ?? [],
    'old'    => (object) ($_SESSION['flash_old'] ?? []),
], JSON_INVALID_UTF8_SUBSTITUTE);
unset($_SESSION['flash_errors'], $_SESSION['flash_old']);
