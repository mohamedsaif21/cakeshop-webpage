# Shafa's Dessert House — Next.js (App Router)

## Setup
1. Paste your original CSS (everything between `<style>` and `</style>`) into `app/globals.css`.
2. Copy your images into `public/`, keeping the same folder names:
   
3. Run:
   npm install
   npm run dev

## Database
The menu API and POS menu use Prisma with PostgreSQL. Create a PostgreSQL database,
copy `.env.example` to `.env`, and set `DATABASE_URL` to its connection string.
Keep that value private and do not commit `.env`.

For your dedicated hosted database, run these commands once its connection string
is configured:

```bash
npm run db:generate
npm run db:deploy
npm run db:seed
```

Use `npm run db:migrate` only with a separate development database.

The seed command imports the current menu records from `data/menu.json`, excluding
the active `test` placeholder. The public homepage catalog remains unchanged for now;
it has separate hard-coded product data.

## Admin access and image uploads
The `/shafa-pos` page and menu/photo write APIs require the owner password. Set a
strong `ADMIN_PASSWORD` and an `ADMIN_SESSION_SECRET` of at least 32 characters in
`.env` and in the deployment environment. Generate a session secret with:

```bash
node -p "require('node:crypto').randomBytes(32).toString('base64url')"
```

Create a **public** Vercel Blob store and set its `BLOB_READ_WRITE_TOKEN` in `.env`
and the deployment environment. Photo uploads go directly from the browser to Blob;
the token endpoint is protected by the owner session.
