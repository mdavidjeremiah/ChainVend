import { CryptoToken } from "@/lib/platform";

export type Product = {
  id: string;
  name: string;
  category: string;
  priceUsd: number;
  inventory: number;
  image: string;
  seller: string;
  storeSlug: string;
  shortCode: string;
  origin: string;
};

export type Store = {
  name: string;
  slug: string;
  shortCode: string;
  owner: string;
  category: string;
  description: string;
  coverImage: string;
  walletTokens: CryptoToken[];
  rating: number;
  orders: number;
  products: Product[];
};

export const demoProducts: Product[] = [
  {
    id: "prd-cv-001",
    name: "Exporter grade smart watches",
    category: "Electronics",
    priceUsd: 148,
    inventory: 124,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    seller: "Metroline Gadgets",
    storeSlug: "metroline-gadgets",
    shortCode: "m7g4x",
    origin: "Shenzhen",
  },
  {
    id: "prd-cv-002",
    name: "Premium leather travel bags",
    category: "Wholesale goods",
    priceUsd: 86,
    inventory: 72,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
    seller: "Nile Trade House",
    storeSlug: "nile-trade-house",
    shortCode: "n9l2v",
    origin: "Cairo",
  },
  {
    id: "prd-cv-003",
    name: "Studio headphones bulk lot",
    category: "Audio",
    priceUsd: 54,
    inventory: 210,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    seller: "Harbor Audio Supply",
    storeSlug: "harbor-audio-supply",
    shortCode: "h3a8p",
    origin: "Dubai",
  },
  {
    id: "prd-cv-004",
    name: "Tailored cotton shirts carton",
    category: "Apparel",
    priceUsd: 34,
    inventory: 310,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    seller: "Kariakoo Apparel Co.",
    storeSlug: "kariakoo-apparel",
    shortCode: "k8r6a",
    origin: "Dar es Salaam",
  },
  {
    id: "prd-cv-005",
    name: "Single origin coffee sacks",
    category: "Commodities",
    priceUsd: 119,
    inventory: 48,
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80",
    seller: "Rift Valley Exchange",
    storeSlug: "rift-valley-exchange",
    shortCode: "r4v2e",
    origin: "Nairobi",
  },
  {
    id: "prd-cv-006",
    name: "Solar lantern reseller pack",
    category: "Energy",
    priceUsd: 63,
    inventory: 160,
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
    seller: "BrightRoute Solar",
    storeSlug: "brightroute-solar",
    shortCode: "b5s9r",
    origin: "Accra",
  },
];

export const demoStores: Store[] = [
  {
    name: "Metroline Gadgets",
    slug: "metroline-gadgets",
    shortCode: "m7g4x",
    owner: "Lina Park",
    category: "Electronics",
    description:
      "Verified consumer electronics for regional resellers, priced for fast crypto settlement.",
    coverImage:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    walletTokens: ["USDC", "ETH", "BTC"],
    rating: 4.9,
    orders: 1840,
    products: demoProducts.filter((product) => product.storeSlug === "metroline-gadgets"),
  },
  {
    name: "Nile Trade House",
    slug: "nile-trade-house",
    shortCode: "n9l2v",
    owner: "Amir Hassan",
    category: "Wholesale goods",
    description:
      "Curated travel accessories and durable goods for boutique retailers and importers.",
    coverImage:
      "https://images.unsplash.com/photo-1491933382434-500287f9b54b?auto=format&fit=crop&w=1200&q=80",
    walletTokens: ["USDT", "USDC", "BTC"],
    rating: 4.8,
    orders: 920,
    products: demoProducts.filter((product) => product.storeSlug === "nile-trade-house"),
  },
  {
    name: "Rift Valley Exchange",
    slug: "rift-valley-exchange",
    shortCode: "r4v2e",
    owner: "Moses Kariuki",
    category: "Commodities",
    description:
      "Exporter-ready agricultural goods with transparent inventory and stablecoin invoicing.",
    coverImage:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1200&q=80",
    walletTokens: ["USDC", "USDT"],
    rating: 4.7,
    orders: 1340,
    products: demoProducts.filter((product) => product.storeSlug === "rift-valley-exchange"),
  },
];

export const marketplaceMetrics = [
  { label: "Seller GMV", value: "$8.4M", detail: "crypto settled" },
  { label: "Active stores", value: "3,280", detail: "across 41 markets" },
  { label: "Avg. payout", value: "4 min", detail: "stablecoin routes" },
  { label: "Short links", value: "18K", detail: "campaign ready" },
];

export function findStoreBySlug(slug: string) {
  return demoStores.find((store) => store.slug === slug) ?? demoStores[0];
}

export function findStoreByShortCode(code: string) {
  return demoStores.find((store) => store.shortCode === code) ?? demoStores[0];
}

export function findProduct(productId: string) {
  return demoProducts.find((product) => product.id === productId) ?? demoProducts[0];
}
