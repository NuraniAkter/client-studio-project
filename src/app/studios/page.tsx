import React, { Suspense } from "react";
import { StudiosExplorer } from "@/components/StudiosExplorer";
import { BrandedSpinner } from "@/components/StudioSkeleton";

export default function StudiosPage() {
  return (
    <Suspense fallback={<BrandedSpinner label="Loading studio directory..." />}>
      <StudiosExplorer />
    </Suspense>
  );
}
