<?php
// logout.php
session_start();
require_once __DIR__ . '/backend/config.php';

$_SESSION = [];
session_destroy();

header('Location: ' . BASE_URL . '/signin.html');
exit;
