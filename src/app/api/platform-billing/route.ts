import { NextResponse } from "next/server";
import Stripe from "stripe";
import { ZodError } from "zod";
import { getCurrentActor } from "@/lib/auth";
import { getBaseUrl } from "@/lib/platform";
import { platformBillingSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const input = platformBillingSchema.parse(await request.json());
    const actor = await getCurrentActor();

    if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_SELLER_PLAN_PRICE_ID) {
      return NextResponse.json(
        {
          error:
            "Stripe seller billing is not configured. Add STRIPE_SECRET_KEY and STRIPE_SELLER_PLAN_PRICE_ID.",
        },
        { status: 503 },
      );
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      client_reference_id: actor.userId,
      line_items: [
        {
          price: process.env.STRIPE_SELLER_PLAN_PRICE_ID,
          quantity: 1,
        },
      ],
      metadata: {
        plan: input.plan,
        product_checkout_policy: "crypto_only",
      },
      success_url: `${getBaseUrl()}/dashboard?billing=success`,
      cancel_url: `${getBaseUrl()}/dashboard?billing=cancelled`,
    });

    return NextResponse.json({
      url: session.url,
      id: session.id,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: error.issues[0]?.message ?? "Invalid billing payload." },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to start billing." },
      { status: 500 },
    );
  }
}
