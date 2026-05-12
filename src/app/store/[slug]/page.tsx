import type { Metadata } from "next";
import { StorefrontView } from "@/components/storefront-view";
import { findStoreBySlug } from "@/lib/demo-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const store = findStoreBySlug(slug);

  return {
    title: store.name,
    description: store.description,
  };
}

export default async function StorePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const store = findStoreBySlug(slug);

  return <StorefrontView store={store} />;
}
