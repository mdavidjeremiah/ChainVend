import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { findProduct } from "@/lib/demo-data";
import {
  convertUsdToToken,
  createPaymentReference,
  getTokenNetwork,
  getWalletAddress,
} from "@/lib/crypto-payments";
import { hasDatabase } from "@/lib/env";
import { checkoutSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const input = checkoutSchema.parse(await request.json());
    const product = findProduct(input.productId);
    const subtotalUsd = product.priceUsd * input.quantity;
    const reference = createPaymentReference();
    const amountCrypto = convertUsdToToken(subtotalUsd, input.token);
    const network = getTokenNetwork(input.token);
    const walletAddress = getWalletAddress(input.token);
    const expiresAt = new Date(Date.now() + 1000 * 60 * 20).toISOString();

    return NextResponse.json(
      {
        reference,
        mode: hasDatabase() ? "live" : "demo",
        order: {
          productId: product.id,
          productName: product.name,
          quantity: input.quantity,
          subtotalUsd,
          status: "pending_payment",
        },
        payment: {
          token: input.token,
          network,
          amountCrypto,
          walletAddress,
          expiresAt,
          qrPayload: `${input.token}:${walletAddress}?amount=${amountCrypto}&label=${reference}&network=${network}`,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: error.issues[0]?.message ?? "Invalid checkout payload." },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create checkout." },
      { status: 500 },
    );
  }
}
