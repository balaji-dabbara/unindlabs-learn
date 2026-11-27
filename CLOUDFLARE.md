# Cloudflare Deployment

## Recommended setup: Cloudflare Pages with Git integration

Cloudflare Pages is the simplest deployment target for this Vite single-page application.

1. Sign in to the Cloudflare Dashboard.
2. Open **Workers & Pages**.
3. Choose **Create application** > **Pages** > **Connect to Git**.
4. Select `balaji-dabbara/unindlabs-learn`.
5. Configure the build:
   - Framework preset: **Vite**
   - Production branch: `main`
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node.js version: `20` or newer
6. Deploy.

Client-side routes are handled by `public/_redirects`, which publishes a Vite build fallback for routes such as `/resources` and `/paths/foundations`.

## Direct CLI deployment

Authenticate Wrangler once:

```bash
npx wrangler login
```

Preview the built app locally through Cloudflare:

```bash
npm run preview:cloudflare
```

Deploy:

```bash
npm run deploy:cloudflare
```

The CLI creates or updates the `unindlabs-learn` Pages project. Deployment requires a Cloudflare account and Pages access.

## Custom domain

After the first deployment:

1. Open the Pages project.
2. Choose **Custom domains**.
3. Add the intended learner-facing domain, for example `learn.unindlabs.com`.
4. Follow the DNS prompts.

Use the custom domain for the Launchpad marketing site redirect and keep the LMS repository separate.

## Environment and secrets

No secrets are required for the current static LMS. Do not place API keys in `VITE_*` variables unless they are intentionally public. Authentication and persistent progress integrations will need separate secure server-side boundaries.
