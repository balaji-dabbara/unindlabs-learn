# Cloudflare Deployment

## Recommended setup: Cloudflare Pages with Git integration

Cloudflare Pages is the simplest deployment target for this Vite single-page application.

1. In the Cloudflare Dashboard, open **Workers & Pages**.
2. Choose **Create application** > **Pages** > **Connect to Git**.
3. Select `balaji-dabbara/unindlabs-learn`.
4. Configure the build:
   - Framework preset: **Vite**
   - Production branch: `main` or `feat/canonical-syllabus` while validating the branch
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node.js version: `20` or newer
5. Deploy.

Do not configure this repository under **Workers Builds** and then use Pages build settings. If Cloudflare displays the warning about `wrangler deploy`, verify that the project was created as **Pages** rather than a Worker.

Do not use a `/* /index.html 200` rule for the Worker assets deployment. It conflicts with Cloudflare Worker assets fallback handling and can be reported as an infinite redirect loop.

## Worker assets alternative

The repository can also be deployed as a Cloudflare Worker with static assets:

```bash
npm run deploy:worker
```

This uses `wrangler.toml` and serves `dist/` with SPA fallback handling. Use this only when the Cloudflare project is intentionally configured as a Worker.

## Direct Pages deployment

Authenticate Wrangler once:

```bash
npx wrangler login
```

Preview the built app locally through Cloudflare:

```bash
npm run preview:cloudflare
```

Deploy through Pages:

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
