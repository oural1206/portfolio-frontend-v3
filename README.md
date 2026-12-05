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

## Statistiques Umami

Ajoute `jules.jardri.com` dans **Websites** sur Umami Cloud ou sur ton instance Umami. Dans le code de suivi fourni par Umami, récupère `data-website-id` et `src`. Configure ces valeurs dans l’environnement du conteneur de production.

```dotenv
NUXT_PUBLIC_UMAMI_WEBSITE_ID=<data-website-id>
NUXT_PUBLIC_UMAMI_SCRIPT_URL=<src du script en HTTPS>
NUXT_PUBLIC_UMAMI_DOMAINS=jules.jardri.com
```

Recrée le conteneur avec ces variables. Umami suit les chargements de page et la navigation interne de Nuxt. Le suivi est limité aux noms d’hôtes listés dans `NUXT_PUBLIC_UMAMI_DOMAINS` et exclut les paramètres et fragments des URL visitées. Pour vérifier l’installation, ouvre le portfolio, navigue vers une autre page et regarde les deux vues dans **Realtime** dans Umami.

Pour désactiver la collecte, retire `NUXT_PUBLIC_UMAMI_WEBSITE_ID` de l’environnement du conteneur et recrée-le. La modification des variables ne demande pas de reconstruire l’image Docker. Les statistiques déjà collectées restent dans Umami.
