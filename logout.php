<?php
// logout.php
require_once __DIR__ . '/backend/session.php';

$_SESSION = [];
session_destroy();
redirect('signin.html');
