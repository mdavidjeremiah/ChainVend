export type IntegrationStatus = {
  name: string;
  ready: boolean;
  detail: string;
};

export function getIntegrationStatus(): IntegrationStatus[] {
  return [
    {
      name: "Clerk",
      ready: Boolean(
        process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY,
      ),
      detail: "Seller and buyer identity",
    },
    {
      name: "Neon",
      ready: Boolean(process.env.DATABASE_URL),
      detail: "Postgres marketplace data",
    },
    {
      name: "Cloudflare R2",
      ready: Boolean(
        process.env.CLOUDFLARE_ACCOUNT_ID &&
          process.env.CLOUDFLARE_R2_ACCESS_KEY_ID &&
          process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY &&
          process.env.CLOUDFLARE_R2_BUCKET,
      ),
      detail: "Product media uploads",
    },
    {
      name: "Crypto wallets",
      ready: Boolean(
        process.env.CRYPTO_WALLET_USDC ||
          process.env.CRYPTO_WALLET_USDT ||
          process.env.CRYPTO_WALLET_ETH ||
          process.env.CRYPTO_WALLET_BTC,
      ),
      detail: "Buyer product checkout",
    },
    {
      name: "Stripe",
      ready: Boolean(process.env.STRIPE_SECRET_KEY && process.env.STRIPE_SELLER_PLAN_PRICE_ID),
      detail: "Seller platform billing",
    },
  ];
}

export function hasDatabase() {
  return Boolean(process.env.DATABASE_URL);
}

export function hasR2Uploads() {
  return Boolean(
    process.env.CLOUDFLARE_ACCOUNT_ID &&
      process.env.CLOUDFLARE_R2_ACCESS_KEY_ID &&
      process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY &&
      process.env.CLOUDFLARE_R2_BUCKET,
  );
}
