"use client";

import Link from "next/link";
import { SignInButton, SignUpButton, UserButton, useUser } from "@clerk/nextjs";
import { UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AuthActions({ enabled }: { enabled: boolean }) {
  if (!enabled) {
    return (
      <Button asChild variant="outline" size="sm">
        <Link href="/dashboard">
          <UserRound />
          Demo access
        </Link>
      </Button>
    );
  }

  return (
    <LiveAuthActions />
  );
}

function LiveAuthActions() {
  const { isLoaded, isSignedIn } = useUser();

  if (!isLoaded) {
    return <div className="h-9 w-28 rounded-md bg-muted" />;
  }

  if (!isSignedIn) {
    return (
      <div className="flex items-center gap-2">
        <SignInButton mode="modal">
          <Button variant="ghost" size="sm">
            Sign in
          </Button>
        </SignInButton>
        <SignUpButton mode="modal">
          <Button size="sm">Open store</Button>
        </SignUpButton>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Button asChild variant="outline" size="sm">
        <Link href="/dashboard">Dashboard</Link>
      </Button>
      <UserButton />
    </div>
  );
}
