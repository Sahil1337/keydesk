<p align="center">
  <img src="docs/banner.svg" alt="Authkey: self-hosted license keys with hardware locking" width="100%">
</p>

A license-key server I built in 2023 while learning Node.js, MongoDB and Next.js. Keys are locked to the
first machine that activates them (HWID lock), and can be created and managed from a **Discord bot**,
a **web dashboard**, or an **autobuy webhook** for automated sales.

> This is a learning project, published as it was. See [Known limitations](#known-limitations)
> before using it for anything real.

## Features

- **HWID-locked keys:** the first `/login` stores the hardware ID and IP, and any other machine is refused.
- **Expiring or lifetime keys:** durations like `12h`, `7d`, `30d`, or `lifetime`.
- **Discord bot:** slash commands to create, inspect, renew-check and delete keys, with optional DM delivery.
- **Admin dashboard:** create keys, list them, reset an HWID or delete a key.
- **Public key lookup:** customers paste a key and see its status.
- **Autobuy endpoint:** a storefront calls it after a sale to get a fresh `daily`, `weekly`, `monthly` or `lifetime` key.
- **Webhook log:** every key created through the API is posted to a Discord webhook.

## Architecture

<p align="center">
  <img src="docs/architecture.svg" alt="A client app, storefront, browser and Discord talk to one Node.js process with an Express API, a static dashboard and a Discord bot, backed by MongoDB." width="100%">
</p>

One Node.js process runs the Express API, serves the dashboard's static export, and runs the Discord
bot. Both the API and the bot read and write the same Mongoose model in MongoDB.

```mermaid
sequenceDiagram
    autonumber
    participant C as Client app
    participant A as Express API
    participant DB as MongoDB

    C->>A: POST /login { key, hwid }
    A->>DB: find key
    alt key not found
        A-->>C: 401 Unauthorised
    else expired
        A-->>C: 204 LICENSE_EXPIRED
    else not used yet
        A->>DB: save hwid + ip, used = true
        A-->>C: 200 time remaining
    else same hwid
        A-->>C: 200 time remaining
    else different hwid
        A-->>C: 400 BUY_FROM_AUTHORIZED_SOURCE
    end
```

## Quick start

Requires Node.js 18+ and a MongoDB database.

```bash
yarn install                   # server dependencies (or npm install)
cd SAAS-Dash-master && yarn install && cd ..
```

Fill in `config.js`:

| Field | Purpose |
| --- | --- |
| `mongo_uri` | MongoDB connection string |
| `token` | Discord bot token |
| `owners` | Discord user IDs allowed to run admin commands |
| `secret` | Admin secret used by the API and the dashboard login |
| `autobuy_secret` | Secret your storefront sends to `/api/autobuy` |
| `panels` | Reseller panel logins (`{ name, secret }`) |
| `logs.create` / `logs.login` | Discord webhook URLs for the log messages |

Then build the dashboard and start the server:

```bash
yarn build     # exports the dashboard to SAAS-Dash-master/out
node .         # listens on port 80
```

The dashboard is at `/` (key lookup) and `/admin` (sign in with `secret`).

## API

Admin endpoints take the admin secret in the `Authorization` header.

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| `POST` | `/login` | none | Activate or check a key: `{ key, hwid }` |
| `POST` | `/api/keyinfo` | none | Key details: `{ key }` |
| `POST` | `/api/create` | admin | Create a key: `{ _id, endsIn, lifetime }` |
| `POST` | `/api/deletekey` | admin | Delete a key: `{ key }` |
| `POST` | `/api/resethwid` | admin | Unlock a key from its machine: `{ key }` |
| `GET` | `/api/admin/keys` | admin | List every key |
| `POST` | `/api/admin/login` | admin | Check the admin secret |
| `POST` | `/api/panel/login` | none | Reseller panel login: `{ name, secret }` |
| `POST` | `/api/autobuy` | autobuy | Create a key for a plan: `{ type }` |

```bash
curl -X POST http://localhost/login \
  -H "Content-Type: application/json" \
  -d '{ "key": "SOL-7F3A-91C2", "hwid": "S-1-5-21-3600031676-2200418916-30300824-1001" }'
# {"message":"29 days, 23 hours, 59 minutes"}
```

## Discord bot

| Command | Who | What it does |
| --- | --- | --- |
| `/create time [key] [user]` | owners | Create a key (`7d`, `30d`, `lifetime`, ...) and optionally DM it |
| `/delete key` | owners | Delete a key |
| `/info key` | owners | Show a key's expiry, HWID and usage |
| `/renew key` | everyone | Show when a key expires |
| `/login key` | owners | Test command that calls the login endpoint |
| `/random` | owners | Health-check command |

## Dashboard

Built with Next.js 13 (App Router), Tailwind CSS and react-hot-toast, and exported as static files that
Express serves.

| Public key lookup | Create a key |
| --- | --- |
| ![Key lookup result](docs/screenshots/lookup.png) | ![Create key form](docs/screenshots/create.png) |

![Manage keys page with an expanded key](docs/screenshots/manage.png)

## Project structure

```text
.
├── index.js              # Express API, static dashboard, and bot start-up
├── config.js             # secrets and settings
├── lib/index.js          # Bot class (discord.js client)
├── commands/             # slash commands
├── events/               # ready, interactionCreate
├── utils/                # command and event loaders
├── database/auth.js      # Mongoose model for keys
├── SAAS-Dash-master/     # Next.js dashboard
└── test.js               # small script to try the panel login
```

## Stack

Node.js, Express 4, MongoDB with Mongoose 7, discord.js 14, Next.js 13, React 18 and Tailwind CSS 3.

## Known limitations

I wrote this to learn, and it shows. Things I'd do differently today:

- Secrets live in `config.js` instead of environment variables.
- Keys are generated from MongoDB ObjectIds, which are sequential, not random.
- Some endpoints pass request values straight into MongoDB queries without checking their type.
- `/api/keyinfo` is public and returns the full record, including the HWID.
- There are no tests and no rate limiting.
- The `/login` bot command shells out to a Windows-only `wmic` call.

## License

[MIT](LICENSE)
