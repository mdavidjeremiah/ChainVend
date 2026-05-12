import { z } from "zod";

export const tokenSchema = z.enum(["USDC", "USDT", "ETH", "BTC"]);

export const createStoreSchema = z.object({
  name: z.string().min(3).max(80),
  category: z.string().min(2).max(48),
  description: z.string().min(12).max(280),
  preferredSlug: z.string().min(3).max(72).optional().or(z.literal("")),
});

export const checkoutSchema = z.object({
  productId: z.string().min(3),
  quantity: z.number().int().min(1).max(100).default(1),
  token: tokenSchema.default("USDC"),
});

export const uploadSignSchema = z.object({
  fileName: z.string().min(3).max(180),
  contentType: z.string().min(3).max(120),
  storeSlug: z.string().min(3).max(72),
});

export const platformBillingSchema = z.object({
  plan: z.enum(["pro-seller", "trade-desk"]).default("pro-seller"),
});
