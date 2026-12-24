# Wooden Wonder Furniture Site

Website for a wooden furniture shop: HTML, CSS and JavaScript, with PHP and PostgreSQL for sign in.

## Where to change things

- `pieces.js`: furniture names, descriptions and photos
- `images/`: sample furniture photos, credited in `images/CREDITS.md`
- `style.css`: fonts, colours and layout (colours are at the top)
- `contact.js`: the email address that messages go to
- `backend/config.local.php`: your PostgreSQL password (copy it from `config.local.example.php`; git ignores it)

## Features

- Room photos with markers that open each piece
- Saved pieces, kept in the visitor's browser
- Furniture search
- "Will it fit?" room planner
- AI set picker: describe a room and it picks three pieces that go together. It runs in the browser with [Transformers.js](https://github.com/huggingface/transformers.js) and the all-MiniLM-L6-v2 model, so it needs no API key.

## Run it with XAMPP and PostgreSQL

1. Copy this folder into `C:\xampp\htdocs`.
2. In pgAdmin, create a database named `wooden_wonder`. Open its Query Tool, open `backend/database.sql` and run it.
3. Copy `backend/config.local.example.php` to `backend/config.local.php` and put your PostgreSQL password in it.
4. Open `C:\xampp\php\php.ini`, find `;extension=pdo_pgsql` and remove the `;` at the start.
5. Start (or restart) Apache in the XAMPP control panel. MySQL is not needed.
6. Open http://localhost/Wooden-Wonder-Furniture-Site/ (use your folder's name).

Sign up and sign in only work this way, not by opening the HTML files directly.
