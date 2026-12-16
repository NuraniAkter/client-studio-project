"use client";

import React, { Suspense } from "react";
import { useParams } from "next/navigation";
import { StudioDetailsClient } from "@/components/StudioDetailsClient";
import { BrandedSpinner } from "@/components/StudioSkeleton";

function StudioDetailsInner() {
  const params = useParams<{ id: string }>();
  return <StudioDetailsClient id={String(params?.id || "")} />;
}

export default function StudioDetailsPage() {
  return (
    <Suspense fallback={<BrandedSpinner label="Loading studio specifications..." />}>
      <StudioDetailsInner />
    </Suspense>
  );
}
