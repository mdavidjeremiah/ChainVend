import Link from "next/link";
import Image from "next/image";
import { ExternalLink, ShieldCheck, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/product-card";
import { Product, Store, demoProducts } from "@/lib/demo-data";
import { makeShortStoreUrl } from "@/lib/platform";

export function StorefrontView({ store }: { store: Store }) {
  const products: Product[] = store.products.length
    ? store.products
    : demoProducts.filter((product) => product.storeSlug !== store.slug).slice(0, 3);

  return (
    <div className="bg-background">
      <section className="border-b bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-12">
          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="success">
                <ShieldCheck className="mr-1 size-3" />
                Verified seller
              </Badge>
              <Badge variant="outline">{store.category}</Badge>
            </div>
            <h1 className="mt-5 text-4xl font-semibold tracking-normal sm:text-5xl">
              {store.name}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
              {store.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1 rounded-md border bg-white px-3 py-2">
                <Star className="size-4 fill-amber-400 text-amber-500" />
                {store.rating} rating
              </span>
              <span className="rounded-md border bg-white px-3 py-2">
                {store.orders.toLocaleString()} orders
              </span>
              <span className="rounded-md border bg-white px-3 py-2">
                {store.walletTokens.join(", ")}
              </span>
            </div>
            <Link
              href={makeShortStoreUrl(store.shortCode)}
              className="mt-5 inline-flex items-center gap-2 break-all text-sm font-medium text-emerald-700"
            >
              {makeShortStoreUrl(store.shortCode)}
              <ExternalLink className="size-3" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-lg border bg-muted">
            <Image
              src={store.coverImage}
              alt={`${store.name} cover`}
              width={1200}
              height={760}
              className="h-full min-h-72 w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-emerald-700">Available inventory</p>
            <h2 className="text-2xl font-semibold tracking-normal">Crypto checkout catalog</h2>
          </div>
          <p className="max-w-xl text-sm text-muted-foreground">
            Buyers receive a token amount, network, wallet, and order reference at checkout.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
