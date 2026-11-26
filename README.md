# AUREL ESTATES (demo)

A fictional luxury real estate agency in Lagos, built by KOVA Technologies as a website demonstration.
Next.js (App Router), React, TypeScript, Tailwind CSS. No database: all data lives in local TypeScript files.

## Run it
    npm install
    npm run dev      # http://localhost:3000
    npm run build    # production check

## Where to edit things
- src/lib/config.ts       name, address, hours, demo WhatsApp number, disclosure wording
- src/data/properties.ts  the 8 sample listings (prices, specs, photos, agent)
- src/data/agents.ts      the 3 fictional agents
- src/lib/mortgage.ts     amortisation maths
- public/images           photos (AI-generated)

## Deploy
Push to its own GitHub repo, import it as a new Vercel project, then paste the live URL
into `href` of the real estate demo in KOVA's src/lib/content.ts.
