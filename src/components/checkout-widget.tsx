"use client";

import { useMemo, useState } from "react";
import { Copy, Loader2, WalletCards } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/lib/demo-data";
import { CryptoToken, formatMoney, supportedTokens } from "@/lib/platform";

type CheckoutResponse = {
  reference: string;
  mode: "demo" | "live";
  payment: {
    token: CryptoToken;
    network: string;
    amountCrypto: number;
    walletAddress: string;
    expiresAt: string;
    qrPayload: string;
  };
};

export function CheckoutWidget({ product }: { product: Product }) {
  const [token, setToken] = useState<CryptoToken>("USDC");
  const [quantity, setQuantity] = useState(1);
  const [checkout, setCheckout] = useState<CheckoutResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const total = useMemo(() => product.priceUsd * quantity, [product.priceUsd, quantity]);

  async function startCheckout() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          quantity,
          token,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Unable to create checkout.");
      }

      setCheckout(payload);
    } catch (checkoutError) {
      setError(
        checkoutError instanceof Error
          ? checkoutError.message
          : "Unable to create checkout.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function copyPayment() {
    if (!checkout) {
      return;
    }

    await navigator.clipboard.writeText(checkout.payment.qrPayload);
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full">
          <WalletCards />
          Pay with crypto
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Crypto checkout</DialogTitle>
          <DialogDescription>
            {product.name} from {product.seller}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor={`token-${product.id}`}>Settlement token</Label>
            <select
              id={`token-${product.id}`}
              value={token}
              onChange={(event) => setToken(event.target.value as CryptoToken)}
              className="h-10 rounded-md border border-input bg-background px-3 text-sm shadow-xs focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
            >
              {supportedTokens.map((item) => (
                <option key={item.symbol} value={item.symbol}>
                  {item.symbol} on {item.network}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor={`qty-${product.id}`}>Quantity</Label>
            <input
              id={`qty-${product.id}`}
              type="number"
              min={1}
              max={100}
              value={quantity}
              onChange={(event) => setQuantity(Number(event.target.value))}
              className="h-10 rounded-md border border-input bg-background px-3 text-sm shadow-xs focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
            />
          </div>

          <div className="rounded-lg border bg-muted/40 p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-muted-foreground">Order total</span>
              <span className="text-xl font-semibold">{formatMoney(total)}</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Product checkout has no card fallback.
            </p>
          </div>

          <Button onClick={startCheckout} disabled={loading}>
            {loading ? <Loader2 className="animate-spin" /> : <WalletCards />}
            Generate payment
          </Button>

          {error ? (
            <p className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </p>
          ) : null}

          {checkout ? (
            <div className="grid gap-3 rounded-lg border bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium">{checkout.reference}</p>
                <Badge variant={checkout.mode === "live" ? "success" : "warning"}>
                  {checkout.mode}
                </Badge>
              </div>
              <div className="grid gap-1 text-sm">
                <span className="text-muted-foreground">Amount</span>
                <span className="font-mono">
                  {checkout.payment.amountCrypto} {checkout.payment.token}
                </span>
              </div>
              <div className="grid gap-1 text-sm">
                <span className="text-muted-foreground">Wallet</span>
                <span className="break-all font-mono text-xs">
                  {checkout.payment.walletAddress}
                </span>
              </div>
              <Button variant="outline" onClick={copyPayment}>
                <Copy />
                Copy payment payload
              </Button>
            </div>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
