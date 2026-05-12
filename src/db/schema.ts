import { sql } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

export const userRole = pgEnum("user_role", ["buyer", "seller", "admin"]);
export const storeStatus = pgEnum("store_status", ["draft", "active", "paused"]);
export const orderStatus = pgEnum("order_status", [
  "pending_payment",
  "paid",
  "processing",
  "fulfilled",
  "cancelled",
]);
export const cryptoToken = pgEnum("crypto_token", ["USDC", "USDT", "ETH", "BTC"]);
export const uploadStatus = pgEnum("upload_status", ["signed", "uploaded", "attached"]);

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
};

export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    clerkId: text("clerk_id").notNull(),
    email: text("email"),
    displayName: text("display_name"),
    role: userRole("role").default("buyer").notNull(),
    ...timestamps,
  },
  (table) => [uniqueIndex("users_clerk_id_idx").on(table.clerkId)],
);

export const stores = pgTable(
  "stores",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    ownerClerkId: text("owner_clerk_id").notNull(),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    shortCode: text("short_code").notNull(),
    category: text("category").notNull(),
    description: text("description").notNull(),
    status: storeStatus("status").default("draft").notNull(),
    coverImageUrl: text("cover_image_url"),
    acceptedTokens: text("accepted_tokens")
      .array()
      .notNull()
      .default(sql`ARRAY['USDC','USDT','ETH','BTC']::text[]`),
    sellerFeeBps: integer("seller_fee_bps").default(120).notNull(),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("stores_slug_idx").on(table.slug),
    uniqueIndex("stores_short_code_idx").on(table.shortCode),
    index("stores_owner_clerk_id_idx").on(table.ownerClerkId),
  ],
);

export const products = pgTable(
  "products",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    storeId: uuid("store_id")
      .references(() => stores.id, { onDelete: "cascade" })
      .notNull(),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    description: text("description").notNull(),
    category: text("category").notNull(),
    priceUsd: numeric("price_usd", { precision: 12, scale: 2 }).notNull(),
    inventory: integer("inventory").default(0).notNull(),
    isPublished: boolean("is_published").default(false).notNull(),
    metadata: jsonb("metadata").$type<Record<string, string | number | boolean>>(),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("products_store_slug_idx").on(table.storeId, table.slug),
    index("products_store_id_idx").on(table.storeId),
  ],
);

export const productImages = pgTable(
  "product_images",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    productId: uuid("product_id")
      .references(() => products.id, { onDelete: "cascade" })
      .notNull(),
    r2Key: text("r2_key").notNull(),
    url: text("url").notNull(),
    alt: text("alt"),
    position: integer("position").default(0).notNull(),
    ...timestamps,
  },
  (table) => [index("product_images_product_id_idx").on(table.productId)],
);

export const orders = pgTable(
  "orders",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    storeId: uuid("store_id")
      .references(() => stores.id, { onDelete: "restrict" })
      .notNull(),
    buyerClerkId: text("buyer_clerk_id"),
    reference: text("reference").notNull(),
    status: orderStatus("status").default("pending_payment").notNull(),
    subtotalUsd: numeric("subtotal_usd", { precision: 12, scale: 2 }).notNull(),
    settlementToken: cryptoToken("settlement_token").notNull(),
    settlementNetwork: text("settlement_network").notNull(),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("orders_reference_idx").on(table.reference),
    index("orders_store_id_idx").on(table.storeId),
  ],
);

export const orderItems = pgTable(
  "order_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orderId: uuid("order_id")
      .references(() => orders.id, { onDelete: "cascade" })
      .notNull(),
    productId: uuid("product_id").references(() => products.id, {
      onDelete: "set null",
    }),
    name: text("name").notNull(),
    quantity: integer("quantity").notNull(),
    unitPriceUsd: numeric("unit_price_usd", { precision: 12, scale: 2 }).notNull(),
    ...timestamps,
  },
  (table) => [index("order_items_order_id_idx").on(table.orderId)],
);

export const cryptoPayments = pgTable(
  "crypto_payments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orderId: uuid("order_id")
      .references(() => orders.id, { onDelete: "cascade" })
      .notNull(),
    token: cryptoToken("token").notNull(),
    network: text("network").notNull(),
    walletAddress: text("wallet_address").notNull(),
    amountCrypto: numeric("amount_crypto", { precision: 24, scale: 8 }).notNull(),
    txHash: text("tx_hash"),
    confirmedAt: timestamp("confirmed_at", { withTimezone: true }),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    ...timestamps,
  },
  (table) => [index("crypto_payments_order_id_idx").on(table.orderId)],
);

export const uploads = pgTable(
  "uploads",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    storeSlug: text("store_slug").notNull(),
    r2Key: text("r2_key").notNull(),
    contentType: text("content_type").notNull(),
    status: uploadStatus("status").default("signed").notNull(),
    publicUrl: text("public_url"),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("uploads_r2_key_idx").on(table.r2Key),
    index("uploads_store_slug_idx").on(table.storeSlug),
  ],
);

export const platformCharges = pgTable(
  "platform_charges",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    ownerClerkId: text("owner_clerk_id").notNull(),
    stripeSessionId: text("stripe_session_id").notNull(),
    plan: text("plan").notNull(),
    amountUsd: numeric("amount_usd", { precision: 12, scale: 2 }),
    paidAt: timestamp("paid_at", { withTimezone: true }),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("platform_charges_stripe_session_idx").on(table.stripeSessionId),
    index("platform_charges_owner_idx").on(table.ownerClerkId),
  ],
);
