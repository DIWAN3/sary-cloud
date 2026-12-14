# SARY CLOUD 1.4.0

Multilingual Discord server management platform (Arabic, English, Spanish).

## Template catalogue
- 20 templates: 12 Free and 8 PRO.
- 67 categories, 248 channels and 102 suggested roles.
- Free plan: 12 common-use templates, up to 2 servers, 50 activity records.
- PRO plan: all 20 templates, up to 10 servers, 500 activity records.
- Currency: Jordanian Dinar (JOD).

## Repository deployment
The full application source is stored in `sary-cloud-source.zip`. The root Render Blueprint extracts it during its build step and installs the Node dependencies.

1. In Render, select **New → Blueprint**.
2. Connect this repository: https://github.com/DIWAN3/sary-cloud
3. Set the Discord OAuth and bot environment variables in the Render dashboard.
4. Add the Render callback URL to Discord Developer Portal → OAuth2 Redirects.

Do not commit `.env`, bot tokens, Discord client secrets, Stripe keys, or session secrets.

See `DEPLOY.md` for setup notes. The source archive can also be downloaded from the repository and extracted locally.
