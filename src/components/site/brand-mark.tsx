import Link from "next/link";
import { Boxes, Link2 } from "lucide-react";
import { platform } from "@/lib/platform";

export function BrandMark() {
  return (
    <Link href="/" className="flex min-w-0 items-center gap-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground shadow-sm">
        <Boxes className="size-5" />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-base font-semibold leading-tight">
          {platform.name}
        </span>
        <span className="flex items-center gap-1 truncate text-xs text-muted-foreground">
          <Link2 className="size-3" />
          Crypto storefront links
        </span>
      </span>
    </Link>
  );
}
