# Wooden Wonder

A responsive website for a wooden furniture shop, with user accounts and an AI feature that picks furniture for a room you describe.

Built with plain HTML, CSS and JavaScript, PHP and PostgreSQL. It is a self-learning project, started in August 2025.

![Home page with a video of the showroom](docs/home.jpg)

## What it does

- **AI set picker.** Describe a room in your own words, such as "two kids sharing a room", and it picks three pieces that go together.
- **Explore a room.** Press the markers on a room photo to see each piece.
- **"Will it fit?" planner.** Enter the room and furniture sizes to see a plan drawn to scale.
- **Search and saved pieces.** Find any of the 42 pieces, and keep favourites without an account.
- **Accounts.** Sign up, sign in and sign out, with clear error messages.

| AI set picker | "Will it fit?" planner |
|---|---|
| ![Three pieces picked for a shared kids' room](docs/ai-set.jpg) | ![A dining table drawn to scale in a room](docs/fit-planner.jpg) |

| Room catalogue | On a phone |
|---|---|
| ![Bed room furniture in a grid](docs/bedroom.jpg) | <img src="docs/phone.jpg" alt="Living room page on a phone" width="260"> |

## Built with

| Part | Technology |
|---|---|
| Pages | HTML, CSS, JavaScript, with no framework or build step |
| Accounts | PHP 8, PDO, PostgreSQL |
| AI | [Transformers.js](https://github.com/huggingface/transformers.js) with the [all-MiniLM-L6-v2](https://huggingface.co/Xenova/all-MiniLM-L6-v2) model |

## How it works

**The AI runs in the visitor's browser.** The model turns the visitor's words and each piece's description into lists of numbers that capture meaning (embeddings). The closest piece is picked first. Two more follow, each of a different type, and pieces from the same room and wood tone score higher. No API key or paid service is needed, and the visitor's words stay on their device. The code is in [`ai-set.js`](ai-set.js).

**One catalogue feeds everything.** The room pages, search, saved list and AI all read from [`pieces.js`](pieces.js), so a new piece is added in one place.

**Accounts are handled with care:**

- Passwords are stored as hashes, never as plain text
- Database queries use prepared statements, which protects against SQL injection
- The session ID changes at sign in, and scripts cannot read the session cookie
- The database allows one account per email, whatever the capital letters
- The database password lives in a file that git ignores

## Run it on your computer

You need [XAMPP](https://www.apachefriends.org/) with PHP 8 and [PostgreSQL](https://www.postgresql.org/download/).

1. Clone this repository into XAMPP's `htdocs` folder:
   ```
   git clone https://github.com/PrabhaniJeewanthika/Wooden-Wonder-Furniture-Site.git
   ```
2. In pgAdmin, create a database named `wooden_wonder`. Open its Query Tool, open `backend/database.sql` and run it.
3. Copy `backend/config.local.example.php` to `backend/config.local.php` and put your PostgreSQL password in it.
4. In XAMPP's `php/php.ini`, find `;extension=pdo_pgsql` and remove the `;` at the start.
5. Start Apache in the XAMPP control panel, or restart it if it is already running.
6. Open http://localhost/Wooden-Wonder-Furniture-Site/

Accounts only work this way, not by opening the HTML files directly.

## Find your way around the code

| File | What is in it |
|---|---|
| `index.html`, `bedroom.html` and the other pages | Page content |
| `style.css` | Fonts, colours and layout |
| `pieces.js` | Furniture names, descriptions and photos |
| `ai-set.js`, `fit.js`, `explorer.js`, `search.js`, `saved.js` | One feature each |
| `signup.php`, `signin.php`, `logout.php`, `account.php` | Account requests |
| `backend/` | Database connection, user accounts, sessions and the SQL file |

## Next steps

- Make "Remember me" work and add a password reset
- Add automated tests
- Put the site online

## Credits

Some furniture photos are samples from Unsplash, credited in [`images/CREDITS.md`](images/CREDITS.md). They do not show real stock.
