<p align="center">
  <img src="docs/banner.svg" alt="Authkey" width="100%">
</p>

A license-key server I built in 2023 while learning Node.js, MongoDB and Next.js. Each key locks to
the first machine that activates it (HWID lock). Keys are managed from a Discord bot, a web
dashboard, or an autobuy webhook for automated sales.

> A learning project, published as it was. It may need updates to run today.

## Features

- **HWID-locked keys** that expire after a set time or never (`12h`, `7d`, `lifetime`)
- **Discord bot** with slash commands to create, inspect and delete keys
- **Admin dashboard** to create keys, list them, reset an HWID or delete a key
- **Public key lookup** page for customers
- **Autobuy endpoint** that hands a storefront a fresh `daily`, `weekly`, `monthly` or `lifetime` key

## Architecture

<p align="center">
  <img src="docs/architecture.svg" alt="A client app, storefront, browser and Discord talk to one Node.js process with an Express API, a static dashboard and a Discord bot, backed by MongoDB." width="100%">
</p>

One Node.js process runs the Express API, serves the dashboard's static export and runs the bot.
The API and the bot share one Mongoose model.

## Screenshots

| Key lookup | Create a key | Manage keys |
| --- | --- | --- |
| ![Key lookup](docs/screenshots/lookup.png) | ![Create key](docs/screenshots/create.png) | ![Manage keys](docs/screenshots/manage.png) |

## Run it

Needs Node.js 18+ and MongoDB. Fill in `config.js` (Mongo URI, bot token, owner IDs, secrets), then:

```bash
yarn install
cd dashboard && yarn install && cd ..
yarn build    # exports the dashboard to dashboard/out
node .        # http://localhost:80
```

## API

Admin routes take the admin secret in the `Authorization` header.

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| `POST` | `/login` | none | Activate or check a key: `{ key, hwid }` |
| `POST` | `/api/keyinfo` | none | Key details |
| `POST` | `/api/create` | admin | Create a key |
| `POST` | `/api/deletekey` | admin | Delete a key |
| `POST` | `/api/resethwid` | admin | Unlock a key from its machine |
| `GET` | `/api/admin/keys` | admin | List keys |
| `POST` | `/api/autobuy` | autobuy | Create a key for a plan |

## Discord commands

`/create`, `/delete`, `/info` (owners) and `/renew` (everyone). `/login` and `/random` are test commands.

## Stack

Node.js, Express 4, MongoDB with Mongoose 7, discord.js 14, Next.js 13, React 18, Tailwind CSS.

## Known limitations

- Secrets live in `config.js`, not environment variables.
- Keys come from sequential MongoDB ObjectIds, not random values.
- Some endpoints pass request values into queries without type checks.
- No tests and no rate limiting.

## License

[MIT](LICENSE)
