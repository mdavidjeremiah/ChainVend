import type { Metadata } from "next";
import { StorefrontView } from "@/components/storefront-view";
import { findStoreByShortCode } from "@/lib/demo-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code } = await params;
  const store = findStoreByShortCode(code);

  return {
    title: `${store.name} short store`,
    description: store.description,
  };
}

export default async function ShortStorePage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const store = findStoreByShortCode(code);

  return <StorefrontView store={store} />;
}
