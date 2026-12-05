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

L’image Docker est configurée pour envoyer les statistiques de `jules.jardri.com` à Umami Cloud avec un identifiant de site public. Le navigateur charge Umami uniquement après acceptation. Umami suit alors les chargements de page et la navigation interne de Nuxt, en excluant les paramètres et fragments des URL visitées.

Les choix d’accepter ou de refuser sont mémorisés pendant 180 jours dans le navigateur. Le lien **Préférences de confidentialité** en pied de page permet de changer de choix à tout moment. Un retrait bloque les nouveaux envois, y compris si le script est déjà chargé.

Pour vérifier l’installation, ouvre le portfolio dans une fenêtre privée, accepte les statistiques, navigue vers une autre page et regarde les deux vues dans **Realtime** dans Umami.

Ces variables peuvent être remplacées dans l’environnement du conteneur si le site change de domaine ou d’instance Umami. Les valeurs de `data-website-id` et `src` sont disponibles dans le code de suivi affiché dans Umami.

```dotenv
NUXT_PUBLIC_UMAMI_WEBSITE_ID=<data-website-id>
NUXT_PUBLIC_UMAMI_SCRIPT_URL=<src du script en HTTPS>
NUXT_PUBLIC_UMAMI_DOMAINS=jules.jardri.com
```

Pour désactiver la collecte, définis `NUXT_PUBLIC_UMAMI_WEBSITE_ID` à une chaîne vide dans l’environnement du déploiement, puis recrée le conteneur. La modification des variables ne demande pas de reconstruire l’image Docker. Les statistiques déjà collectées restent dans Umami.
