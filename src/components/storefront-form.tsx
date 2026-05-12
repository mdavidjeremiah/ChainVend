"use client";

import { FormEvent, useState } from "react";
import { Check, Copy, Loader2, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

type CreatedStore = {
  store: {
    name: string;
    slug: string;
    shortCode: string;
    shortUrl: string;
  };
  mode: "demo" | "live";
};

export function StorefrontForm() {
  const [result, setResult] = useState<CreatedStore | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function createStore(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setCopied(false);

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/stores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          category: formData.get("category"),
          description: formData.get("description"),
          preferredSlug: formData.get("preferredSlug"),
        }),
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Unable to create store.");
      }

      setResult(payload);
    } catch (storeError) {
      setError(
        storeError instanceof Error ? storeError.message : "Unable to create store.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function copyShortUrl() {
    if (!result) {
      return;
    }

    await navigator.clipboard.writeText(result.store.shortUrl);
    setCopied(true);
  }

  return (
    <div className="grid gap-5">
      <form onSubmit={createStore} className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="store-name">Store name</Label>
          <Input id="store-name" name="name" placeholder="Atlas Export Desk" required />
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="store-category">Category</Label>
            <Input
              id="store-category"
              name="category"
              placeholder="Electronics, apparel, commodities"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="store-slug">Preferred URL</Label>
            <Input id="store-slug" name="preferredSlug" placeholder="atlas-export" />
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="store-description">Store description</Label>
          <Textarea
            id="store-description"
            name="description"
            placeholder="Tell buyers what you sell, where you ship, and the tokens you accept."
            required
          />
        </div>
        <Button disabled={loading}>
          {loading ? <Loader2 className="animate-spin" /> : <Store />}
          Create storefront link
        </Button>
      </form>

      {error ? (
        <p className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </p>
      ) : null}

      {result ? (
        <div className="rounded-lg border bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-semibold">{result.store.name}</p>
              <p className="break-all text-sm text-muted-foreground">
                {result.store.shortUrl}
              </p>
            </div>
            <Badge variant={result.mode === "live" ? "success" : "warning"}>
              {result.mode}
            </Badge>
          </div>
          <Button className="mt-4" variant="outline" onClick={copyShortUrl}>
            {copied ? <Check /> : <Copy />}
            {copied ? "Copied" : "Copy short URL"}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
