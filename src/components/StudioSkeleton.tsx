import React from "react";
import { StudioSpaceMark } from "@/components/StudioSpaceLogo";

export function StudioCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
      <div className="h-52 w-full animate-pulse bg-muted" />
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between">
          <div className="h-5 w-24 animate-pulse rounded-full bg-muted" />
          <div className="h-5 w-12 animate-pulse rounded-full bg-muted" />
        </div>
        <div className="h-6 w-3/4 animate-pulse rounded-md bg-muted" />
        <div className="h-4 w-1/2 animate-pulse rounded-md bg-muted" />
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="h-6 w-20 animate-pulse rounded-md bg-muted" />
          <div className="h-9 w-28 animate-pulse rounded-lg bg-muted" />
        </div>
      </div>
    </div>
  );
}

export function BrandedSpinner({ label = "Loading studio spaces..." }: { label?: string }) {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 py-12">
      <StudioSpaceMark className="size-14" spin />
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
    </div>
  );
}
