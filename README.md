# Dhruv Kanwar | Nuxt Portfolio

A Nuxt 4 migration of the Dhruv Kanwar portfolio, containing the original landing page, experience, projects, certifications, tech stack, contact form, and dark/light theme.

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

## Contact Form Email

Copy `.env.example` to `.env` and set the SMTP host, port, username, password, sender address, and contact recipient. The SMTP password is read only by the server; do not expose it through `runtimeConfig.public` or commit `.env`. The contact form sends the message to the configured recipient and an acknowledgement to the sender.

## Production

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
