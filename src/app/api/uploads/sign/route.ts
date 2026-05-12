import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { hasR2Uploads } from "@/lib/env";
import { slugify } from "@/lib/slug";
import { uploadSignSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const input = uploadSignSchema.parse(await request.json());
    const extension = input.fileName.split(".").pop()?.toLowerCase() ?? "bin";
    const safeName = slugify(input.fileName.replace(/\.[^.]+$/, "")) || "product";
    const key = `${input.storeSlug}/${Date.now()}-${safeName}.${extension}`;
    const publicUrl = process.env.CLOUDFLARE_R2_PUBLIC_URL
      ? `${process.env.CLOUDFLARE_R2_PUBLIC_URL.replace(/\/$/, "")}/${key}`
      : null;

    if (!hasR2Uploads()) {
      return NextResponse.json({
        mode: "demo",
        key,
        uploadUrl: null,
        publicUrl,
      });
    }

    const client = new S3Client({
      region: "auto",
      endpoint: `https://${process.env.CLOUDFLARE_ACCOUNT_ID}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID!,
        secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY!,
      },
    });

    const command = new PutObjectCommand({
      Bucket: process.env.CLOUDFLARE_R2_BUCKET!,
      Key: key,
      ContentType: input.contentType,
    });

    const uploadUrl = await getSignedUrl(client, command, { expiresIn: 300 });

    return NextResponse.json({
      mode: "live",
      key,
      uploadUrl,
      publicUrl,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: error.issues[0]?.message ?? "Invalid upload payload." },
        { status: 400 },
      );
    }

    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to sign upload." },
      { status: 500 },
    );
  }
}
