# ፍሬ ሀይማኖት · FRE HAYMANOT Sunday School

Website and management platform for an Ethiopian Orthodox Tewahedo Sunday School.
Bilingual (Amharic default, English), mobile-first.

## Status

| Phase | What | State |
|---|---|---|
| 1–2 | Design + all frontend pages | Done |
| 3 | Test and fix frontend | In progress |
| 4–5 | GitHub repo + GitHub Pages | Instructions below |
| 6–12 | Python backend, SQLite, Telegram bot, admin dashboard, deployment | Not built yet |

The registration form currently **validates only**. Until the backend exists and `API_BASE_URL` is set in
`frontend/js/config.js`, it tells the visitor that nothing was sent. `admin.html` arrives with the backend.

## Folder structure

```
fre-haymanot/
├── frontend/                 <- published on GitHub Pages
│   ├── index.html about.html history.html mission.html teachers.html
│   ├── departments.html lessons.html articles.html events.html news.html
│   ├── gallery.html videos.html register.html contact.html 404.html
│   ├── css/style.css
│   ├── js/
│   │   ├── config.js         <- YOUR settings (API address, contact details)
│   │   ├── content.js        <- YOUR events, news, lessons, departments, teachers
│   │   ├── i18n.js           <- all Amharic / English text
│   │   ├── layout.js         <- header, footer, language switch, menu
│   │   ├── pages.js          <- draws the cards from content.js
│   │   └── register.js       <- registration form logic
│   └── assets/               <- logo.svg, hero.svg (add gallery photos here)
├── backend/                  <- Python API + Telegram bot (later phases, NOT on GitHub Pages)
├── .github/workflows/pages.yml
├── .gitignore
└── README.md
```

## Run it on your Windows PC

1. Install **Python** from https://www.python.org/downloads/ (tick "Add python.exe to PATH") – or install **VS Code** and its "Live Server" extension.
2. Open the `fre-haymanot` folder, then open **PowerShell** in it (File Explorer → address bar → type `powershell` → Enter).
3. Run:
   ```
   cd frontend
   python -m http.server 8000
   ```
4. Open http://localhost:8000 in your browser. Stop the server with `Ctrl + C`.

## Fill in your real information

- **Contact details and settings:** `frontend/js/config.js`
- **Departments, events, news, lessons, articles, teachers, photos, videos:** `frontend/js/content.js`
- **Wording of the site (both languages):** `frontend/js/i18n.js`

Everything marked "Placeholder" is sample text. When it is real, remove `ph: true` from the item, or set
`SHOW_PLACEHOLDER_NOTES: false` in `config.js`. Please have a fluent Amharic speaker review the Amharic text.

## Publish on GitHub Pages (Phases 4–5)

1. Install Git: https://git-scm.com/download/win
2. Create an account at https://github.com and click **New repository**. Name it `fre-haymanot`. Do not add a README there.
3. In PowerShell, inside the `fre-haymanot` folder:
   ```
   git init
   git add .
   git commit -m "Initial frontend"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/fre-haymanot.git
   git push -u origin main
   ```
4. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
5. Open the **Actions** tab; when "Deploy frontend to GitHub Pages" turns green, your site is at
   `https://YOUR-USERNAME.github.io/fre-haymanot/`.

Every later `git add . && git commit -m "..." && git push` updates the live site.

> **Security:** the repository may be public. Never put passwords, the Telegram bot token or member data in it.
> `.gitignore` already excludes `.env` files and database files.
