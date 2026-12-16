"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Star, Heart, ArrowUpRight, Users, BadgeCheck } from "lucide-react";
import type { Studio } from "@/types/studio";
import { StudioImage } from "@/components/StudioImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface StudioCardProps {
  studio: Studio;
  isSaved?: boolean;
  onToggleWishlist?: (studioId: string) => void;
}

export function StudioCard({
  studio,
  isSaved = false,
  onToggleWishlist,
}: StudioCardProps) {
  const topAmenities = (studio.amenities || []).slice(0, 2);
  const extraCount = Math.max(0, (studio.amenities || []).length - 2);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card text-card-foreground shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-500/60 hover:shadow-[0_18px_40px_-15px_rgba(245,158,11,0.22)]">
      {/* Image Header */}
      <div className="relative h-56 w-full overflow-hidden bg-muted">
        <StudioImage
          src={studio.imageUrl}
          alt={studio.title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/15 to-zinc-950/35" />

        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          <Badge className="border border-white/15 bg-zinc-950/75 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md">
            {studio.category}
          </Badge>
        </div>

        <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-zinc-950/75 px-2.5 py-1 text-xs font-semibold text-amber-400 backdrop-blur-md">
            <Star className="size-3.5 fill-amber-400 text-amber-400" />
            {Number(studio.rating || 5).toFixed(1)}
          </span>
          {onToggleWishlist && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggleWishlist(studio._id);
              }}
              aria-label={isSaved ? "Remove from saved studios" : "Save studio"}
              className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-zinc-950/75 text-white backdrop-blur-md transition-all hover:scale-110 hover:bg-zinc-900"
            >
              <Heart
                className={`size-4 transition-colors ${
                  isSaved ? "fill-rose-500 text-rose-500" : "text-white"
                }`}
              />
            </button>
          )}
        </div>

        <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between text-xs text-white/95">
          <span className="inline-flex items-center gap-1.5 truncate font-medium">
            <MapPin className="size-3.5 shrink-0 text-amber-400" />
            <span className="truncate">{studio.location}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-sm">
            <Users className="size-3 text-amber-400" />
            Up to {studio.maxCapacity}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="line-clamp-1 text-lg font-bold tracking-tight transition-colors group-hover:text-amber-500">
              {studio.title}
            </h3>
          </div>
          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {studio.overview}
          </p>

          {/* Amenity preview chips */}
          {topAmenities.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {topAmenities.map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                >
                  {item}
                </span>
              ))}
              {extraCount > 0 && (
                <span className="rounded-md bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                  +{extraCount} more
                </span>
              )}
            </div>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border/80 pt-4">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-extrabold tracking-tight text-foreground">
                ${studio.hourlyRate}
              </span>
              <span className="text-xs font-medium text-muted-foreground">
                / hr
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
              <BadgeCheck className="size-3 text-emerald-500" />
              {studio.ownerName}
            </span>
          </div>

          <Button
            size="sm"
            className="h-9 rounded-xl bg-zinc-900 px-4 font-semibold text-white shadow-xs transition-all hover:bg-amber-500 hover:text-zinc-950 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-amber-400"
            render={<Link href={`/studios/${studio._id}`} />}
          >
            View Details
            <ArrowUpRight className="size-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
