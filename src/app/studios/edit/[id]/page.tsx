"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Pencil } from "lucide-react";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";
import type { Studio } from "@/types/studio";
import { PrivateRoute } from "@/components/PrivateRoute";
import { StudioForm } from "@/components/StudioForm";
import { BrandedSpinner } from "@/components/StudioSkeleton";

function EditStudioContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = String(params?.id || "");

  const [studio, setStudio] = useState<Studio | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    apiFetch<{ studio: Studio }>(`/api/studios/${id}`, { auth: false })
      .then((res) => setStudio(res.studio))
      .catch(() => {
        toast.error("Could not load studio for editing.");
        router.push("/my-listings");
      })
      .finally(() => setLoading(false));
  }, [id, router]);

  if (loading || !studio) {
    return <BrandedSpinner label="Loading studio details..." />;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-500">
          <Pencil className="size-3.5" />
          Edit Workspace
        </span>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">
          Update Studio Listing
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Modify pricing, amenities, or photos for {studio.title}.
        </p>
      </div>

      <StudioForm
        mode="edit"
        userName={studio.ownerName}
        userEmail={studio.ownerEmail}
        initialStudio={studio}
      />
    </div>
  );
}

export default function EditStudioPage() {
  return (
    <Suspense fallback={<BrandedSpinner label="Loading studio details..." />}>
      <PrivateRoute>
        <EditStudioContent />
      </PrivateRoute>
    </Suspense>
  );
}
