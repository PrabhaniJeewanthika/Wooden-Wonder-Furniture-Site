# Wooden Wonder Furniture Site

Website for a wooden furniture shop: HTML, CSS and JavaScript, with PHP and MySQL for sign in.

## Where to change things

- `pieces.js`: furniture names, descriptions and photos
- `style.css`: fonts, colours and layout (colours are at the top)
- `contact.js`: the email address that messages go to
- `backend/config.php`: database details

## Features

- Room photos with markers that open each piece
- Saved pieces, kept in the visitor's browser
- Furniture search
- "Will it fit?" room planner
- AI set picker: describe a room and it picks three pieces that go together. It runs in the browser with [Transformers.js](https://github.com/huggingface/transformers.js) and the all-MiniLM-L6-v2 model, so it needs no API key.

## Run it with XAMPP

1. Copy this folder into `C:\xampp\htdocs`.
2. Start Apache and MySQL in the XAMPP control panel.
3. Open http://localhost/phpmyadmin, choose Import, and import `backend/database.sql`.
4. Open http://localhost/Wooden-Wonder-Furniture-Site/ (use your folder's name).

Sign up and sign in only work this way, not by opening the HTML files directly.
