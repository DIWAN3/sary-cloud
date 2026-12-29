# SARY CLOUD 1.4.0

A multilingual Discord server management platform with Arabic, English and Spanish interfaces.

## What's included
- 20 Discord server templates: **12 Free and 8 PRO**.
- 67 categories, 248 channels and 102 suggested roles across the catalogue.
- Discord OAuth login and a server picker restricted to guild owners and users with the Administrator permission.
- Interactive dashboard, template search/filter/details, localized content, welcome-message settings and activity logs.
- Primary currency: **Jordanian Dinar (JOD)**.
- PostgreSQL persistence and optional Stripe subscription checkout/webhook.

## Hosting architecture
- **Netlify** hosts the public website from `netlify-site/`.
- A Netlify Function proxies `/api/*`, `/auth/*`, `/webhooks/*` and `/health` to the backend on the same site origin.
- **Render** runs the persistent Node.js API and Discord Gateway bot process, plus PostgreSQL.
- Discord and database secrets stay on the backend host. The browser never receives the Bot Token or OAuth Client Secret.

This split keeps the website on Netlify while the Discord Gateway connection remains on a persistent Node service.

## Deploy
1. Connect this repository to Netlify. The root `netlify.toml` configures the site automatically.
2. Deploy the backend and PostgreSQL using the existing Render Blueprint in `render.yaml`.
3. Set `SARY_API_ORIGIN` in Netlify to the Render backend origin.
4. Set `APP_URL` and `DISCORD_REDIRECT_URI` on Render to the final Netlify URL.
5. Add the exact Discord OAuth callback URL in Discord Developer Portal.

See [NETLIFY-DEPLOY-AR.md](NETLIFY-DEPLOY-AR.md) for the complete Arabic setup guide and [DEPLOY.md](DEPLOY.md) for backend configuration.

## Security
Never commit `.env`, Discord Bot Tokens, Discord OAuth Client Secrets, Stripe private keys or session secrets. Configure them as runtime environment variables on the backend host. Set `SARY_API_ORIGIN` in Netlify's Environment Variables UI, not in frontend code.
