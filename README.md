# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Birth date for builds

Set `BIRTH_DATE` to a calendar date in `YYYY-MM-DD` format in a local
`.env` file or as an encrypted Cloudflare Pages variable. Keep the actual
date out of Git. The build calculates age using São Paulo time and publishes
only the age. Both `npm run build` and `npm run generate` require this value.
Set it for both Production and Preview in Cloudflare Pages. Local development
can omit it, in which case the introduction leaves out the age.
Regenerate the site to refresh the displayed age after a birthday.

## Cloudflare Pages

Use the Node version in `.nvmrc` and run `npm ci` on a fresh checkout.
Connect both custom domains to the same Pages project. Set the build command
to `npm run generate`, the output directory to `dist`, and leave the root
directory blank. Pages discovers the repository's `functions/` directory
during Git deployments.

| Domain | Language | Local preview |
| --- | --- | --- |
| santiago.dev | English | http://en.localhost:8788 |
| santiago.dev.br | Brazilian Portuguese | http://pt-br.localhost:8788 |

Run the following commands to preview the deployment locally.

```bash
npm run generate
npm run preview:cloudflare
```

While Wrangler is running, use `npm run test:cloudflare` in another terminal
to compare each domain's responses with its static export. Generated footer
links point to the production domains. Use `npm run dev` for local language
switching. Unknown hosts, including Pages preview URLs, default to English.

### Routing and assets

The generator builds standalone exports under `.cache/sites/{en,pt-br}` and
assembles a single deployment in `dist`. It shares identical files and fails
if two files with the same public path have different contents unless
they are listed in `config/pages.ts`.

The generated `dist/_routes.json` only invokes the Pages Function for the
homepage, its index alias, the Nuxt payload and latest build manifest, and
the internal locale paths (which return 404). Pages serves JavaScript,
styles, fonts, translation files and other assets directly. The function
selects a prerendered file using the hostname mapping in `config/sites.ts`.

## Node server build

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
