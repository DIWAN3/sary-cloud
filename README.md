# SARY CLOUD 1.4.0

A multilingual Discord server management platform with Arabic, English and Spanish interfaces.

## What's included
- 20 real Discord server templates: **12 Free and 8 PRO**.
- 67 categories, 248 channels and 102 suggested roles across the catalogue.
- Discord OAuth login and server picker restricted to guild owners and users with the Administrator permission.
- Interactive dashboard, template search/filter/details, localized content, welcome-message preview and activity logs.
- Primary currency: **Jordanian Dinar (JOD)**.
- PostgreSQL persistence, Stripe subscription checkout and webhook endpoint.
- Render Blueprint for hosted deployment.

## Deploy
Use **New → Blueprint** in Render and connect this repository:
https://github.com/DIWAN3/sary-cloud

See [DEPLOY.md](DEPLOY.md) for Discord OAuth, environment variables, PostgreSQL and optional Stripe configuration.

The application source is packaged into base64 chunks under `source/`. The root Render build command recombines the chunks, extracts the source archive and installs the Node dependencies. This lets GitHub hold the complete application source without committing secrets.

## Security
Never commit `.env`, Discord bot tokens, Discord OAuth client secrets, Stripe private keys or session secrets. Configure them as environment variables in Render.
