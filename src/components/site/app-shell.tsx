import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { AuthActions } from "@/components/auth-actions";
import { BrandMark } from "@/components/site/brand-mark";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { href: "/", label: "Marketplace" },
  { href: "/dashboard", label: "Seller desk" },
  { href: "/s/m7g4x", label: "Short URL demo" },
];

export function AppShell({
  children,
  clerkEnabled,
}: {
  children: React.ReactNode;
  clerkEnabled: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <BrandMark />
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Badge variant="success" className="hidden gap-1 sm:flex">
              <ShieldCheck className="size-3" />
              Crypto checkout
            </Badge>
            <AuthActions enabled={clerkEnabled} />
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t bg-white">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="font-medium text-foreground">ChainVend commerce rails</p>
            <p>Product purchases settle only in crypto. Seller plan billing can use Stripe.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/dashboard" className="inline-flex items-center gap-1 hover:text-foreground">
              Create store <ArrowUpRight className="size-3" />
            </Link>
            <Link href="/s/n9l2v" className="inline-flex items-center gap-1 hover:text-foreground">
              View store <ArrowUpRight className="size-3" />
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
