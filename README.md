# Happy Prime Store

Amazon affiliate store: Next.js 16, React 19, Prisma 6, MariaDB (XAMPP), Tailwind 4.

## Run it

1. Start MySQL in the XAMPP Control Panel.
2. Double-click `setup.bat` (safe to run again).
3. Open http://localhost:3000. Admin: http://localhost:3000/admin

`setup.bat` creates `.env` on first run. Admin email and password are `ADMIN_SEED_EMAIL` and `ADMIN_SEED_PASSWORD` in `.env`.

## Before going live

- Replace the sample products and add your Amazon tag in Admin > Settings.
- Use a new `JWT_SECRET` and admin password on the server, and set `NEXT_PUBLIC_SITE_URL` to the https address.
- `npm run build`, then `npm start`.
- `public/uploads` holds your photos; keep it when you redeploy.
