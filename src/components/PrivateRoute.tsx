"use client";

import React, { Suspense, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { BrandedSpinner } from "@/components/StudioSkeleton";

function PrivateRouteInner({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace(`/login?callbackUrl=${encodeURIComponent(pathname || "/")}`);
    }
  }, [isPending, session, router, pathname]);

  if (isPending || !session?.user) {
    return <BrandedSpinner label="Verifying creator session..." />;
  }

  return <>{children}</>;
}

export function PrivateRoute({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<BrandedSpinner label="Verifying creator session..." />}>
      <PrivateRouteInner>{children}</PrivateRouteInner>
    </Suspense>
  );
}
