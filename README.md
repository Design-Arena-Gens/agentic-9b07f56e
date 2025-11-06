# Pulseboard Marketing Game

Pulseboard is an AI-powered SaaS marketing game dashboard that lets you run growth simulations, track squad momentum, and orchestrate GTM missions inside a polished web experience. The solution is built for instant deployment on Vercel using modern Next.js App Router patterns and Tailwind CSS styling.

## Project Layout

```
├── README.md                  # Root instructions (this file)
└── dashboard/                 # Next.js marketing game app
    ├── app/                   # App Router routes & layouts
    ├── public/                # Static assets
    ├── package.json           # Workspace scripts & deps
    └── ...                    # Configuration (tsconfig, lint, tailwind)
```

## Getting Started

Navigate into the Next.js workspace and install dependencies:

```bash
cd dashboard
npm install
```

Run the development server:

```bash
npm run dev
```

Visit `http://localhost:3000` to explore the dashboard. The main experience lives in `app/page.tsx`.

## Available Scripts

Run all scripts from inside the `dashboard` directory.

- `npm run dev` – start the development server with hot reload
- `npm run build` – create an optimized production build
- `npm start` – launch the production server against the generated build
- `npm run lint` – run ESLint with the Next.js shareable config

## Tech Stack

- **Next.js 15 App Router** for server-first React
- **Tailwind CSS** via the PostCSS-powered `@tailwindcss/postcss` plugin
- **TypeScript** with strict linting and modern module resolution
- **Geist Font** pairing for a clean, futuristic interface

## Deployment

The project is ready for Vercel. From the repository root:

```bash
cd dashboard
npm run build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-9b07f56e
```

Once the deploy completes, verify the production endpoint:

```bash
curl https://agentic-9b07f56e.vercel.app
```

## Customization Notes

- Tweak metrics, missions, and squads inside `app/page.tsx`.
- Tailwind utility overrides live in `app/globals.css`.
- Update site metadata through `app/layout.tsx`.

Welcome to the Growth Command Center—spin up your squads and start stacking multipliers.
