export const platform = {
  name: "ChainVend",
  tagline: "Crypto-native storefronts for modern trade",
  description:
    "A multivendor marketplace for traders, wholesalers, and independent merchants who want fast store launches, marketable short links, crypto checkout, and clean seller operations.",
};

export type CryptoToken = "USDC" | "USDT" | "ETH" | "BTC";

export const supportedTokens: Array<{
  symbol: CryptoToken;
  network: string;
  settlementWindow: string;
  accent: string;
}> = [
  {
    symbol: "USDC",
    network: "Base",
    settlementWindow: "2 min",
    accent: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    symbol: "USDT",
    network: "TRON",
    settlementWindow: "1 min",
    accent: "bg-teal-50 text-teal-700 border-teal-200",
  },
  {
    symbol: "ETH",
    network: "Ethereum",
    settlementWindow: "12 min",
    accent: "bg-violet-50 text-violet-700 border-violet-200",
  },
  {
    symbol: "BTC",
    network: "Bitcoin",
    settlementWindow: "25 min",
    accent: "bg-amber-50 text-amber-800 border-amber-200",
  },
];

export function getBaseUrl() {
  return process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ?? "http://localhost:3000";
}

export function makeShortStoreUrl(code: string) {
  return `${getBaseUrl()}/s/${code}`;
}

export function formatMoney(value: number, currency = "USD") {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}
