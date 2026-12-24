<?php
// backend/config.php

// Update these for your local DB
define('DB_HOST', '127.0.0.1');
define('DB_NAME', 'wooden_wonder');
define('DB_USER', 'root');         // XAMPP default
define('DB_PASS', '');             // XAMPP default (empty)
define('DB_CHARSET', 'utf8mb4');

// Folder the site is in, worked out from the address of the running page:
// "/wooden-wonder" for http://localhost/wooden-wonder/signin.php, "" at the top level.
$folder = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'])), '/');
define('BASE_URL', implode('/', array_map('rawurlencode', explode('/', $folder))));
