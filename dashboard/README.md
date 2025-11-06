## Pulseboard Marketing Game

Pulseboard turns your go-to-market motion into an interactive AI-powered competition. The dashboard combines growth diagnostics, squad standings, mission decks, and a scenario simulator so marketing teams can “play” their way into higher ARR.

### Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` and explore the command center. Primary UI elements live in `app/page.tsx`.

### Production Build

```bash
npm run build
npm start
```

### Project Highlights

- Growth Simulator with adjustable spend, automation, and retention sliders
- Funnel diagnostics, radar visualization, and live action log
- Squad league standings and mission cards to drive gamified collaboration
- Tailwind CSS styling with custom gradients and glassmorphism accents

### Deployment

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-9b07f56e
```

After deployment, verify the live site:

```bash
curl https://agentic-9b07f56e.vercel.app
```
