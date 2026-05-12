import { Activity, Package, ReceiptText, Store, WalletCards } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IntegrationStatusList } from "@/components/integration-status";
import { PlatformBillingButton } from "@/components/platform-billing-button";
import { StorefrontForm } from "@/components/storefront-form";
import { UploadSigner } from "@/components/upload-signer";
import { demoProducts } from "@/lib/demo-data";
import { formatMoney } from "@/lib/platform";

const stats = [
  { label: "Crypto revenue", value: "$42,860", icon: WalletCards, accent: "bg-emerald-50 text-emerald-700" },
  { label: "Live SKUs", value: "128", icon: Package, accent: "bg-sky-50 text-sky-700" },
  { label: "Open orders", value: "24", icon: ReceiptText, accent: "bg-amber-50 text-amber-800" },
  { label: "Short link CTR", value: "8.7%", icon: Activity, accent: "bg-rose-50 text-rose-700" },
];

export default function DashboardPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Badge variant="success">
            <Store className="mr-1 size-3" />
            Seller desk
          </Badge>
          <h1 className="mt-4 text-4xl font-semibold tracking-normal">
            Store, catalog, and settlement control
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Launch storefronts, issue short URLs, prepare product media, and manage the crypto-first purchase path.
          </p>
        </div>
        <PlatformBillingButton />
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center justify-between gap-4 p-5">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="mt-1 text-3xl font-semibold">{stat.value}</p>
              </div>
              <div className={`grid size-11 place-items-center rounded-md ${stat.accent}`}>
                <stat.icon className="size-5" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>New storefront</CardTitle>
            <CardDescription>
              Store records are written to Neon when DATABASE_URL is configured; otherwise the form returns a demo short link.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <StorefrontForm />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Product media</CardTitle>
            <CardDescription>
              Signed uploads use Cloudflare R2 with S3-compatible credentials.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <UploadSigner />
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card>
          <CardHeader>
            <CardTitle>Recent crypto orders</CardTitle>
            <CardDescription>
              Buyer product payments are tracked as crypto payment intents.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            {demoProducts.slice(0, 4).map((product, index) => (
              <div
                key={product.id}
                className="flex items-center justify-between gap-3 rounded-lg border bg-white p-3"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">{product.name}</p>
                  <p className="text-sm text-muted-foreground">
                    CV-{(10928 + index).toString()} · {product.seller}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{formatMoney(product.priceUsd)}</p>
                  <Badge variant={index % 2 === 0 ? "success" : "warning"}>
                    {index % 2 === 0 ? "paid" : "pending"}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="grid content-start gap-5">
          <div>
            <p className="text-sm font-medium text-emerald-700">Environment</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-normal">
              Integration readiness
            </h2>
          </div>
          <IntegrationStatusList />
        </div>
      </div>
    </div>
  );
}
