import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeDollarSign,
  Boxes,
  Globe2,
  LineChart,
  Link2,
  Store,
  WalletCards,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IntegrationStatusList } from "@/components/integration-status";
import { ProductCard } from "@/components/product-card";
import { StorefrontForm } from "@/components/storefront-form";
import { demoProducts, demoStores, marketplaceMetrics } from "@/lib/demo-data";
import { formatMoney, platform, supportedTokens } from "@/lib/platform";

export default function Home() {
  const heroProduct = demoProducts[0];

  return (
    <div>
      <section className="border-b bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:py-12">
          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="success">
                <WalletCards className="mr-1 size-3" />
                Crypto-only product checkout
              </Badge>
              <Badge variant="outline">Multivendor</Badge>
            </div>
            <h1 className="mt-5 text-5xl font-semibold tracking-normal sm:text-6xl">
              {platform.name}
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-muted-foreground">
              {platform.tagline} for traders, wholesalers, and business owners who sell with short storefront links and settle buyer orders in crypto.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/dashboard">
                  Open seller desk
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/s/m7g4x">
                  View short URL
                  <Link2 />
                </Link>
              </Button>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {marketplaceMetrics.map((metric) => (
                <div key={metric.label} className="rounded-lg border bg-muted/35 p-3">
                  <p className="text-xl font-semibold">{metric.value}</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="overflow-hidden rounded-lg border bg-muted">
              <Image
                src={heroProduct.image}
                alt={heroProduct.name}
                width={900}
                height={900}
                className="h-full min-h-80 w-full object-cover"
              />
            </div>
            <div className="grid content-between gap-4">
              <div className="rounded-lg border bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Live product</p>
                    <h2 className="mt-1 text-xl font-semibold leading-7">
                      {heroProduct.name}
                    </h2>
                  </div>
                  <Badge variant="secondary">{heroProduct.category}</Badge>
                </div>
                <div className="mt-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-3xl font-semibold">
                      {formatMoney(heroProduct.priceUsd)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {heroProduct.inventory} units ready
                    </p>
                  </div>
                  <div className="rounded-lg border bg-emerald-50 px-3 py-2 text-right">
                    <p className="text-xs text-emerald-700">Seller link</p>
                    <p className="font-mono text-sm">/s/{heroProduct.shortCode}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border bg-white p-5 shadow-sm">
                <p className="text-sm font-medium text-muted-foreground">Accepted tokens</p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {supportedTokens.map((token) => (
                    <div
                      key={token.symbol}
                      className={`rounded-md border px-3 py-2 text-sm ${token.accent}`}
                    >
                      <p className="font-semibold">{token.symbol}</p>
                      <p className="text-xs">{token.network}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border bg-primary p-5 text-primary-foreground shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="grid size-10 place-items-center rounded-md bg-white/12">
                    <BadgeDollarSign className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/70">Settlement policy</p>
                    <p className="font-semibold">No card checkout for buyer products</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Tabs defaultValue="products">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium text-emerald-700">Market operations</p>
              <h2 className="text-3xl font-semibold tracking-normal">Buy, sell, and promote</h2>
            </div>
            <TabsList>
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="stores">Stores</TabsTrigger>
              <TabsTrigger value="launch">Launch</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="products">
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {demoProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="stores">
            <div className="grid gap-5 lg:grid-cols-3">
              {demoStores.map((store) => (
                <Card key={store.slug} className="overflow-hidden">
                  <div className="aspect-[16/9] overflow-hidden bg-muted">
                    <Image
                      src={store.coverImage}
                      alt={`${store.name} cover`}
                      width={1200}
                      height={675}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between gap-3">
                      <CardTitle>{store.name}</CardTitle>
                      <Badge variant="outline">{store.rating}</Badge>
                    </div>
                    <CardDescription>{store.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-4">
                    <div className="flex flex-wrap gap-2">
                      {store.walletTokens.map((token) => (
                        <Badge key={token} variant="secondary">
                          {token}
                        </Badge>
                      ))}
                    </div>
                    <Button asChild variant="outline">
                      <Link href={`/s/${store.shortCode}`}>
                        Open short store
                        <ArrowRight />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="launch">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="grid gap-4">
                {[
                  {
                    icon: Store,
                    title: "Store ownership",
                    text: "Each seller owns a branded catalog, token policy, and short marketing URL.",
                  },
                  {
                    icon: Boxes,
                    title: "Catalog operations",
                    text: "Product data, inventory, and R2 media keys are modeled for Neon-backed stores.",
                  },
                  {
                    icon: LineChart,
                    title: "Merchant billing",
                    text: "Stripe is reserved for seller subscriptions and non-product platform charges.",
                  },
                  {
                    icon: Globe2,
                    title: "Cross-border settlement",
                    text: "Buyer orders return token amount, network, wallet, and payment reference.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4 rounded-lg border bg-white p-4">
                    <div className="grid size-10 shrink-0 place-items-center rounded-md bg-secondary text-secondary-foreground">
                      <item.icon className="size-5" />
                    </div>
                    <div>
                      <p className="font-semibold">{item.title}</p>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Card>
                <CardHeader>
                  <CardTitle>Create a seller storefront</CardTitle>
                  <CardDescription>
                    Generate the marketable short URL that a trader can put on social posts, invoices, and printed material.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <StorefrontForm />
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </section>

      <section className="border-t bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-5 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium text-emerald-700">Service readiness</p>
              <h2 className="text-2xl font-semibold tracking-normal">Production integration map</h2>
            </div>
            <p className="max-w-2xl text-sm text-muted-foreground">
              Missing secrets keep the app in demo mode while preserving the same UI and API contracts.
            </p>
          </div>
          <IntegrationStatusList />
        </div>
      </section>
    </div>
  );
}
