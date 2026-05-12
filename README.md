# ChainVend

ChainVend is a multivendor e-commerce platform for traders and business owners. Sellers can launch stores, upload product media, create short storefront URLs for marketing, and accept crypto-only buyer purchases. Stripe is reserved for non-product platform billing such as seller subscriptions.

## Stack

- Next.js App Router with TypeScript
- Tailwind CSS with shadcn-style components
- Clerk authentication
- Neon Postgres with Drizzle ORM
- Cloudflare R2 signed uploads
- Crypto checkout payment intents
- Stripe Checkout for seller platform billing

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Copy `.env.example` to `.env.local` and fill in the services you want to run live. Missing secrets keep the app in demo mode while preserving the same UI and API contracts.

Key values:

- `DATABASE_URL` for Neon
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` for Clerk
- `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_R2_ACCESS_KEY_ID`, `CLOUDFLARE_R2_SECRET_ACCESS_KEY`, and `CLOUDFLARE_R2_BUCKET` for R2 uploads
- `CRYPTO_WALLET_USDC`, `CRYPTO_WALLET_USDT`, `CRYPTO_WALLET_ETH`, and `CRYPTO_WALLET_BTC` for buyer checkout
- `STRIPE_SECRET_KEY` and `STRIPE_SELLER_PLAN_PRICE_ID` for seller billing

## Database

The schema is in `src/db/schema.ts`.

```bash
npm run db:generate
npm run db:push
```

## Routes

- `/` marketplace and onboarding experience
- `/dashboard` seller desk
- `/s/[code]` short storefront URLs
- `/store/[slug]` canonical storefront URLs
- `/api/checkout` crypto product payment intent
- `/api/stores` store creation and short URL generation
- `/api/uploads/sign` Cloudflare R2 signed upload URL
- `/api/platform-billing` Stripe Checkout for seller plans
