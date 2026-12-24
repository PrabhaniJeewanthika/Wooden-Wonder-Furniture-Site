<?php
// backend/config.php

// Your own password goes in backend/config.local.php, which git ignores.
// Copy config.local.example.php to make it.
if (is_file(__DIR__ . '/config.local.php')) require_once __DIR__ . '/config.local.php';

// Used for anything config.local.php does not set (PostgreSQL's usual values)
defined('DB_HOST') || define('DB_HOST', '127.0.0.1');
defined('DB_PORT') || define('DB_PORT', '5432');
defined('DB_NAME') || define('DB_NAME', 'wooden_wonder');
defined('DB_USER') || define('DB_USER', 'postgres');
defined('DB_PASS') || define('DB_PASS', '');

// Folder the site is in, worked out from the address of the running page:
// "/wooden-wonder" for http://localhost/wooden-wonder/signin.php, "" at the top level.
$folder = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'])), '/');
define('BASE_URL', implode('/', array_map('rawurlencode', explode('/', $folder))));
