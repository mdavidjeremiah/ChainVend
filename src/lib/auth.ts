import { auth } from "@clerk/nextjs/server";

export async function getCurrentActor() {
  const clerkReady = Boolean(
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY,
  );

  if (!clerkReady) {
    return {
      userId: "demo-trader",
      authenticated: false,
      mode: "demo" as const,
    };
  }

  try {
    const session = await auth();

    return {
      userId: session.userId ?? "anonymous",
      authenticated: Boolean(session.userId),
      mode: "live" as const,
    };
  } catch {
    return {
      userId: "demo-trader",
      authenticated: false,
      mode: "demo" as const,
    };
  }
}
