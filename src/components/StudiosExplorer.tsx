"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Camera,
  Clapperboard,
  DollarSign,
  Mic,
  Music,
  Palette,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { STUDIO_CATEGORIES, type Studio } from "@/types/studio";
import { StudioCard } from "@/components/StudioCard";
import { StudioCardSkeleton } from "@/components/StudioSkeleton";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  "Photo Studio": <Camera className="size-3.5" />,
  "Film Stage": <Clapperboard className="size-3.5" />,
  "Podcast Lounge": <Mic className="size-3.5" />,
  "Music Suite": <Music className="size-3.5" />,
  Workshop: <Palette className="size-3.5" />,
};

export function StudiosExplorer() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { data: session } = useSession();

  const category = searchParams.get("category") || "All";

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [maxPrice, setMaxPrice] = useState("");
  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 250);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams();
    if (category && category !== "All") params.set("category", category);
    if (debouncedSearch.trim()) params.set("search", debouncedSearch.trim());
    if (maxPrice && !Number.isNaN(Number(maxPrice))) {
      params.set("maxPrice", maxPrice);
    }
    if (sort) params.set("sort", sort);

    apiFetch<{ studios: Studio[] }>(`/api/studios?${params.toString()}`, {
      auth: false,
    })
      .then((res) => {
        if (active) setStudios(res.studios || []);
      })
      .catch(() => {
        if (active) toast.error("Failed to fetch studios.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [category, debouncedSearch, maxPrice, sort]);

  useEffect(() => {
    if (!session?.user) return;
    let active = true;
    apiFetch<{ studioIds: string[] }>("/api/wishlist")
      .then((res) => {
        if (active) setSavedIds(res.studioIds || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [session?.user]);

  const effectiveSavedIds = session?.user ? savedIds : [];

  const handleCategoryChange = (nextCategory: string) => {
    setLoading(true);
    if (nextCategory === "All") {
      router.replace("/studios", { scroll: false });
    } else {
      router.replace(`/studios?category=${encodeURIComponent(nextCategory)}`, {
        scroll: false,
      });
    }
  };

  const handleResetFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setMaxPrice("");
    setSort("newest");
    handleCategoryChange("All");
  };

  const handleToggleWishlist = async (studioId: string) => {
    if (!session?.user) {
      toast.error("Please login to save studios to your wishlist.");
      return;
    }
    try {
      const res = await apiFetch<{ saved: boolean; message: string }>(
        "/api/wishlist/toggle",
        {
          method: "POST",
          body: JSON.stringify({ studioId }),
        }
      );
      setSavedIds((prev) =>
        res.saved ? [...prev, studioId] : prev.filter((id) => id !== studioId)
      );
      toast.success(res.message);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to update wishlist."
      );
    }
  };

  const hasActiveFilters = category !== "All" || Boolean(search) || Boolean(maxPrice);

  return (
    <div className="studio-spotlight-bg min-h-[calc(100vh-10rem)]">
      {/* Discovery Banner Header */}
      <section className="border-b border-border/80 bg-card/50 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                <Sparkles className="size-3.5" />
                Studio Directory
              </span>
              <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Explore Creative Studios
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
                Scout vetted photography lofts, cinema stages, podcast suites,
                and recording rooms ready to book by the hour.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold shadow-xs md:self-auto">
              <span className="size-2 rounded-full bg-emerald-500" />
              {loading
                ? "Searching spaces..."
                : `${studios.length} space${studios.length === 1 ? "" : "s"} available`}
            </div>
          </div>

          {/* Floating Filter Toolbar */}
          <div className="mt-7 space-y-4 rounded-2xl border border-border bg-card p-4 shadow-sm">
            <div className="grid gap-3 md:grid-cols-12">
              <div className="relative md:col-span-6">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search by studio name, city, or gear (e.g. cyc wall, Austin, 4K)..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-10 pr-9 pl-10"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="size-4" />
                  </button>
                )}
              </div>

              <div className="relative md:col-span-3">
                <DollarSign className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="number"
                  min="0"
                  placeholder="Max hourly rate"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="h-10 pl-8"
                />
              </div>

              <div className="flex items-center gap-2 md:col-span-3">
                <SlidersHorizontal className="size-4 shrink-0 text-amber-500" />
                <select
                  aria-label="Sort studios"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring"
                >
                  <option value="newest">Sort: Newest Listed</option>
                  <option value="rating">Sort: Highest Rated</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Category Filter Pills with Icons */}
            <div className="flex flex-wrap items-center gap-2 border-t border-border/70 pt-3">
              <button
                type="button"
                onClick={() => handleCategoryChange("All")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  category === "All"
                    ? "bg-amber-500 text-zinc-950 shadow-xs"
                    : "border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                All Categories
              </button>
              {STUDIO_CATEGORIES.map((cat) => {
                const active = category === cat.value;
                return (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => handleCategoryChange(cat.value)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? "bg-amber-500 text-zinc-950 shadow-xs"
                        : "border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {CATEGORY_ICONS[cat.value]}
                    {cat.cardTitle}
                  </button>
                );
              })}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="ml-auto inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-destructive transition-colors hover:bg-destructive/10"
                >
                  <X className="size-3.5" />
                  Clear filters
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Results Grid / Skeleton / Empty State */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <StudioCardSkeleton key={idx} />
            ))}
          </div>
        ) : studios.length === 0 ? (
          <div className="mt-6 flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/80 px-6 py-16 text-center shadow-xs">
            <div className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-500">
              <Search className="size-8" />
            </div>
            <h2 className="text-xl font-bold">No studios match your search</h2>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              Try clearing your price cap, choosing another category, or
              searching for a broader city or equipment keyword.
            </p>
            <Button
              onClick={handleResetFilters}
              className="mt-6 rounded-xl bg-amber-500 px-6 font-semibold text-zinc-950 hover:bg-amber-400"
            >
              Reset All Filters
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {studios.map((studio) => (
              <StudioCard
                key={studio._id}
                studio={studio}
                isSaved={effectiveSavedIds.includes(studio._id)}
                onToggleWishlist={handleToggleWishlist}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
