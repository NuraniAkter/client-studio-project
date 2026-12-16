"use client";

import React from "react";
import { PlusCircle } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { PrivateRoute } from "@/components/PrivateRoute";
import { StudioForm } from "@/components/StudioForm";

function AddStudioContent() {
  const { data: session } = useSession();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-500">
          <PlusCircle className="size-3.5" />
          Host Workspace
        </span>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">
          Add a New Studio Listing
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Publish your photography loft, sound stage, podcast room, or music
          suite for creators to book hourly.
        </p>
      </div>

      <StudioForm
        mode="create"
        userName={session?.user?.name || "Studio Host"}
        userEmail={session?.user?.email || ""}
      />
    </div>
  );
}

export default function AddStudioPage() {
  return (
    <PrivateRoute>
      <AddStudioContent />
    </PrivateRoute>
  );
}
