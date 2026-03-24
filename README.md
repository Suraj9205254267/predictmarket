# PrEdiCtMarKeT

Production-oriented MVP for AI-powered probabilistic stock and mutual fund analysis with no-code admin controls.

## Tech Stack
- Next.js (App Router) + TypeScript + Tailwind + reusable UI components
- Next.js API routes backend
- PostgreSQL + Prisma
- NextAuth (Credentials + Google)
- OpenAI-ready prediction service with mock fallback

## Key Modules
- `app/page.tsx`: user dashboard with search, period selector, predictions, sentiment, chart, insights.
- `app/admin/page.tsx`: no-code admin control panel.
- `app/api/predict`: AI prediction endpoint.
- `app/api/admin/*`: CMS-style controls for content, config, data sources, users, refresh.
- `prisma/schema.prisma`: full data model.
- `prisma/seed.ts`: creates default admin user and platform config.

## Default Developer Login
- Email: `Suraj@9205254267`
- Password: `S@234ninja`

Password is bcrypt hashed in seed logic.

## Run Locally
1. Copy env vars:
   ```bash
   cp .env.example .env
   ```
2. Install deps:
   ```bash
   npm install
   ```
3. Generate Prisma client and run migration:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate -- --name init
   ```
4. Seed database:
   ```bash
   npm run db:seed
   ```
5. Start app:
   ```bash
   npm run dev
   ```

## AI Output Contract
```json
{
  "expected_return": "6% to 12%",
  "confidence": "Medium",
  "sentiment_score": 72,
  "expert_sentiment": "Bullish",
  "key_drivers": [
    "Strong earnings growth",
    "Rising commodity prices"
  ],
  "risks": [
    "Regulatory changes",
    "Global slowdown"
  ]
}
```

## Disclaimer
Always displayed in UI and configurable in admin panel:

> This is AI-generated analysis, not financial advice.
