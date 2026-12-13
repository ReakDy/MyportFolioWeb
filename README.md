# SRD Portfolio
1. In `srd-server/server`, copy `.env.example` to `.env`, configure the database, Telegram bot, and admin login values, then run `npm install` and `npm run dev`.
2. In `srd-portfolio1/srd`, run `npm install` then `npm run dev`. The Vite dev server proxies `/api` requests to the server on port 5000.
3. Put your photo at `public/profile.jpg` (hover effect is in `src/sections/Hero.jsx`) and your CV at `public/cv.pdf`.
4. Edit `src/data/*` for projects, skills, social links and email.

Open `/admin` on the Vite site to manage projects. Configure a unique `ADMIN_USERNAME` and a unique `ADMIN_PASSWORD` of at least 16 characters in the server `.env`; admin login remains disabled until both are set. Admin sessions are stored as hashes in MySQL and expire after eight hours. Use HTTPS when deploying outside local development.

The contact form saves messages in MySQL and sends the full submission to the configured Telegram chat. Set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` in the server's `.env`; never put the bot token in frontend code or the frontend `.env`. Start a chat with the bot before sending messages to your personal chat ID.
