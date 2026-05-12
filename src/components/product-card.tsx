import Link from "next/link";
import Image from "next/image";
import { MapPin, PackageCheck, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { CheckoutWidget } from "@/components/checkout-widget";
import { Product } from "@/lib/demo-data";
import { formatMoney } from "@/lib/platform";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="overflow-hidden">
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={product.image}
          alt={product.name}
          width={900}
          height={675}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      <CardContent className="grid gap-4 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{product.category}</Badge>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="size-3" />
            {product.origin}
          </span>
        </div>
        <div>
          <h3 className="text-base font-semibold leading-6">{product.name}</h3>
          <Link
            href={`/store/${product.storeSlug}`}
            className="mt-1 block truncate text-sm text-muted-foreground hover:text-foreground"
          >
            {product.seller}
          </Link>
        </div>
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-2xl font-semibold">{formatMoney(product.priceUsd)}</p>
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <PackageCheck className="size-3" />
              {product.inventory} in stock
            </p>
          </div>
          <span className="flex items-center gap-1 rounded-md bg-amber-50 px-2 py-1 text-xs font-medium text-amber-800">
            <Star className="size-3 fill-current" />
            4.8
          </span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <CheckoutWidget product={product} />
      </CardFooter>
    </Card>
  );
}
