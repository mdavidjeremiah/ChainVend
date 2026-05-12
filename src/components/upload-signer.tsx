"use client";

import { FormEvent, useState } from "react";
import { CloudUpload, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

type UploadResponse = {
  mode: "demo" | "live";
  key: string;
  uploadUrl: string | null;
  publicUrl: string | null;
};

export function UploadSigner() {
  const [upload, setUpload] = useState<UploadResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function signUpload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const file = formData.get("file");

    if (!(file instanceof File) || file.size === 0) {
      setError("Choose a product image first.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/uploads/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileName: file.name,
          contentType: file.type || "application/octet-stream",
          storeSlug: formData.get("storeSlug"),
        }),
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Unable to sign upload.");
      }

      if (payload.uploadUrl) {
        await fetch(payload.uploadUrl, {
          method: "PUT",
          headers: { "Content-Type": file.type || "application/octet-stream" },
          body: file,
        });
      }

      setUpload(payload);
    } catch (uploadError) {
      setError(
        uploadError instanceof Error ? uploadError.message : "Unable to sign upload.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-4">
      <form onSubmit={signUpload} className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="upload-store">Store slug</Label>
          <Input id="upload-store" name="storeSlug" defaultValue="metroline-gadgets" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="product-file">Product media</Label>
          <Input id="product-file" name="file" type="file" accept="image/*" />
        </div>
        <Button disabled={loading}>
          {loading ? <Loader2 className="animate-spin" /> : <CloudUpload />}
          Upload through R2
        </Button>
      </form>

      {error ? (
        <p className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </p>
      ) : null}

      {upload ? (
        <div className="rounded-lg border bg-white p-4 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-medium">Upload key</p>
            <Badge variant={upload.mode === "live" ? "success" : "warning"}>
              {upload.mode}
            </Badge>
          </div>
          <p className="mt-2 break-all font-mono text-xs text-muted-foreground">
            {upload.key}
          </p>
          {upload.publicUrl ? (
            <p className="mt-2 break-all text-xs text-muted-foreground">
              {upload.publicUrl}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
