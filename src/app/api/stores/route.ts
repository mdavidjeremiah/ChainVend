import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { getDb, schema } from "@/db";
import { getCurrentActor } from "@/lib/auth";
import { hasDatabase } from "@/lib/env";
import { makeShortStoreUrl } from "@/lib/platform";
import { createShortCode, slugify } from "@/lib/slug";
import { createStoreSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const actor = await getCurrentActor();
    const input = createStoreSchema.parse(await request.json());
    const slug = slugify(input.preferredSlug || input.name);
    const shortCode = createShortCode(`${slug}-${actor.userId}`);
    const store = {
      name: input.name,
      slug,
      shortCode,
      shortUrl: makeShortStoreUrl(shortCode),
    };

    if (hasDatabase()) {
      const db = getDb();

      await db.insert(schema.stores).values({
        ownerClerkId: actor.userId,
        name: input.name,
        slug,
        shortCode,
        category: input.category,
        description: input.description,
        status: "draft",
      });
    }

    return NextResponse.json(
      {
        store,
        mode: hasDatabase() ? "live" : "demo",
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: error.issues[0]?.message ?? "Invalid store payload." },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create store." },
      { status: 500 },
    );
  }
}
