"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Search } from "lucide-react";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";
import type { Studio } from "@/types/studio";
import { PrivateRoute } from "@/components/PrivateRoute";
import { StudioCard } from "@/components/StudioCard";
import { StudioCardSkeleton } from "@/components/StudioSkeleton";
import { Button } from "@/components/ui/button";

function WishlistContent() {
  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ studios: Studio[] }>("/api/wishlist")
      .then((res) => setStudios(res.studios || []))
      .catch(() => toast.error("Failed to load saved studios."))
      .finally(() => setLoading(false));
  }, []);

  const handleToggleWishlist = async (studioId: string) => {
    try {
      const res = await apiFetch<{ saved: boolean; message: string }>(
        "/api/wishlist/toggle",
        {
          method: "POST",
          body: JSON.stringify({ studioId }),
        }
      );
      if (!res.saved) {
        setStudios((prev) => prev.filter((s) => s._id !== studioId));
      }
      toast.success(res.message);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to update wishlist."
      );
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-border pb-6">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-rose-500">
          <Heart className="size-3.5 fill-rose-500" />
          Saved Collection
        </span>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">
          Saved Studios Wishlist
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Your shortlisted photography lofts, stages, and recording rooms for
          upcoming shoots.
        </p>
      </div>

      {loading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <StudioCardSkeleton key={idx} />
          ))}
        </div>
      ) : studios.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
          <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-500">
            <Heart className="size-7" />
          </div>
          <h2 className="text-xl font-semibold">Your wishlist is empty</h2>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Tap the heart icon on any studio card to bookmark spaces for your
            next production.
          </p>
          <Button
            className="mt-6 bg-amber-500 font-semibold text-zinc-950 hover:bg-amber-400"
            render={<Link href="/studios" />}
          >
            <Search className="size-4" />
            Explore Studios
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {studios.map((studio) => (
            <StudioCard
              key={studio._id}
              studio={studio}
              isSaved
              onToggleWishlist={handleToggleWishlist}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function WishlistPage() {
  return (
    <PrivateRoute>
      <WishlistContent />
    </PrivateRoute>
  );
}
