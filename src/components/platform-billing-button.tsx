"use client";

import { useState } from "react";
import { CreditCard, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PlatformBillingButton() {
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function startBilling() {
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch("/api/platform-billing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: "pro-seller" }),
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Billing is not configured.");
      }

      if (payload.url) {
        window.location.href = payload.url;
      } else {
        setMessage(payload.message ?? "Billing session created.");
      }
    } catch (billingError) {
      setMessage(
        billingError instanceof Error
          ? billingError.message
          : "Billing is not configured.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-3">
      <Button variant="outline" onClick={startBilling} disabled={loading}>
        {loading ? <Loader2 className="animate-spin" /> : <CreditCard />}
        Upgrade seller plan
      </Button>
      {message ? <p className="text-sm text-muted-foreground">{message}</p> : null}
    </div>
  );
}
