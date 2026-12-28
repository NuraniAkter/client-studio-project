"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Camera,
  Clapperboard,
  Mic,
  Music,
  Palette,
  Search,
  Clock,
  Zap,
  Sparkles,
  ShieldCheck,
  BadgeCheck,
  Wrench,
  Headphones,
  ArrowRight,
  Star,
  Building2,
  CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";
import { API_BASE_URL, apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { STUDIO_CATEGORIES, type Studio } from "@/types/studio";
import { HeroSlider } from "@/components/HeroSlider";
import { StudioCard } from "@/components/StudioCard";
import { StudioImage } from "@/components/StudioImage";
import { StudioCardSkeleton } from "@/components/StudioSkeleton";
import { Button } from "@/components/ui/button";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  "Photo Studio": <Camera className="size-5" />,
  "Film Stage": <Clapperboard className="size-5" />,
  "Podcast Lounge": <Mic className="size-5" />,
  "Music Suite": <Music className="size-5" />,
  Workshop: <Palette className="size-5" />,
};

const CATEGORY_IMAGES: Record<string, string> = {
  "Photo Studio":
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
  "Film Stage":
    "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80",
  "Podcast Lounge":
    "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=800&q=80",
  "Music Suite":
    "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80",
  Workshop:
    "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=800&q=80",
};

const TRUST_METRICS = [
  {
    value: "500+",
    label: "Vetted Creative Spaces",
    icon: <Building2 className="size-4 text-amber-500" />,
  },
  {
    value: "12,000+",
    label: "Shoot Hours Produced",
    icon: <Clock className="size-4 text-amber-500" />,
  },
  {
    value: "$1M",
    label: "Host Liability Shield",
    icon: <ShieldCheck className="size-4 text-emerald-500" />,
  },
  {
    value: "4.9★",
    label: "Average Creator Rating",
    icon: <Star className="size-4 fill-amber-400 text-amber-400" />,
  },
];

const BOOKING_STEPS = [
  {
    step: "01",
    title: "Discover Spaces",
    description:
      "Filter curated photo lofts, sound stages, and recording suites by gear, capacity, and city.",
    icon: <Search className="size-5 text-amber-500" />,
  },
  {
    step: "02",
    title: "Select Shoot Hours",
    description:
      "Inspect real-time confirmed slots and lock in exact start and end hours for your crew.",
    icon: <Clock className="size-5 text-amber-500" />,
  },
  {
    step: "03",
    title: "Book Instantly",
    description:
      "Review transparent hourly rates and security deposits with zero hidden platform markups.",
    icon: <Zap className="size-5 text-amber-500" />,
  },
  {
    step: "04",
    title: "Create & Produce",
    description:
      "Walk in, connect with your verified host, and produce your best work without friction.",
    icon: <Sparkles className="size-5 text-amber-500" />,
  },
];

const GUARANTEES = [
  {
    title: "$1M Liability Protection",
    description:
      "Every verified production booking includes studio property and on-set liability coverage for peace of mind.",
    icon: <ShieldCheck className="size-6 text-amber-400" />,
  },
  {
    title: "Verified Creator Profiles",
    description:
      "Hosts and filmmakers maintain transparent ratings, verified identities, and track records across productions.",
    icon: <BadgeCheck className="size-6 text-amber-400" />,
  },
  {
    title: "Equipment Safety & Deposits",
    description:
      "Clear security deposit holds safeguard high-value lighting rigs, cinema cameras, and analog outboard gear.",
    icon: <Wrench className="size-6 text-amber-400" />,
  },
  {
    title: "24/7 Host & Crew Support",
    description:
      "Dedicated production specialists on standby for overtime extensions, load-in coordination, and emergencies.",
    icon: <Headphones className="size-6 text-amber-400" />,
  },
];

export function HomeClient() {
  const { data: session } = useSession();
  const [featured, setFeatured] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    apiFetch<{ studios: Studio[] }>("/api/studios/featured", { auth: false })
      .then((res) => {
        if (active) setFeatured(res.studios || []);
      })
      .catch((err) => {
        console.error("Failed to load featured studios:", err, API_BASE_URL);
        if (active) toast.error("Could not load featured studios.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!session?.user) return;
    let active = true;
    apiFetch<{ studioIds: string[] }>("/api/wishlist")
      .then((res) => {
        if (active) setSavedIds(res.studioIds || []);
      })
      .catch(() => {
        // Silent if token still syncing
      });
    return () => {
      active = false;
    };
  }, [session?.user]);

  const effectiveSavedIds = session?.user ? savedIds : [];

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

  return (
    <div>
      {/* 1. Interactive Hero Slider */}
      <HeroSlider />

      {/* Trust & Metric Strip */}
      <section className="border-b border-border bg-card/70 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-border sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {TRUST_METRICS.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-center gap-3 px-4 py-5"
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10">
                {item.icon}
              </div>
              <div>
                <p className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
                  {item.value}
                </p>
                <p className="text-xs text-muted-foreground">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Featured Studios (Dynamic from MongoDB .limit(6)) */}
      <section className="studio-spotlight-bg mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
              <Sparkles className="size-3.5" />
              Curated Spaces
            </span>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Featured Production Studios
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
              Top-rated creative spaces ready to book today—from sunlit infinity
              cyc walls to Dolby-ready podcast lounges.
            </p>
          </div>
          <Button
            variant="outline"
            size="lg"
            className="rounded-xl border-border/80 font-semibold hover:border-amber-500/60"
            render={<Link href="/studios" />}
          >
            View All Studios
            <ArrowRight className="size-4" />
          </Button>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, idx) => (
                <StudioCardSkeleton key={idx} />
              ))
            : featured.map((studio) => (
                <StudioCard
                  key={studio._id}
                  studio={studio}
                  isSaved={effectiveSavedIds.includes(studio._id)}
                  onToggleWishlist={handleToggleWishlist}
                />
              ))}
        </div>
      </section>

      {/* 3. Browse by Studio Categories */}
      <section className="border-y border-border bg-muted/35 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
              Explore by Discipline
            </span>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Browse by Studio Categories
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
              Jump straight into workspaces tailored to your shoot, film set, or
              recording session.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {STUDIO_CATEGORIES.map((category) => (
              <Link
                key={category.value}
                href={`/studios?category=${encodeURIComponent(category.value)}`}
                className="group relative flex h-64 flex-col justify-end overflow-hidden rounded-2xl border border-border/80 bg-zinc-950 p-5 text-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-500/70 hover:shadow-[0_18px_36px_-15px_rgba(245,158,11,0.35)]"
              >
                <StudioImage
                  src={CATEGORY_IMAGES[category.value]}
                  alt={category.cardTitle}
                  className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-zinc-950/20" />

                <div className="relative z-10 space-y-2.5">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-white/15 bg-amber-500/20 text-amber-400 backdrop-blur-md transition-colors group-hover:bg-amber-500 group-hover:text-zinc-950">
                    {CATEGORY_ICONS[category.value]}
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-white">
                    {category.cardTitle}
                  </h3>
                  <p className="line-clamp-2 text-xs leading-relaxed text-zinc-300">
                    {category.description}
                  </p>
                  <div className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-amber-400">
                    Browse spaces
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Extra Section 1: How Booking Works */}
      <section
        id="how-it-works"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            4-Step Workflow
          </span>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight sm:text-4xl">
            How Booking Works
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
            From scouting a location to wrapping your production in four simple
            steps.
          </p>
        </div>

        <div className="relative mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Desktop timeline connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-16 left-16 hidden h-px bg-gradient-to-r from-amber-500/20 via-amber-500/60 to-amber-500/20 lg:block"
          />

          {BOOKING_STEPS.map((item) => (
            <div
              key={item.step}
              className="group relative rounded-2xl border border-border/80 bg-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-md"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="relative z-10 flex size-12 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/15 transition-colors group-hover:bg-amber-500/25">
                  {item.icon}
                </div>
                <span className="font-mono text-3xl font-black text-muted-foreground/20 group-hover:text-amber-500/40 transition-colors">
                  {item.step}
                </span>
              </div>
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Extra Section 2: Host Guarantee & Creator Support */}
      <section className="relative overflow-hidden border-t border-border bg-zinc-950 py-20 text-zinc-100">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[620px] -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-400">
                <ShieldCheck className="size-3.5" />
                Built for Real Productions
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Host Guarantee &amp; Creator Support
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                Whether you are renting out a $150k SSL console or bringing a
                12-person film crew onto a sound stage, StudioSpace backs every
                booking with institutional-grade protection.
              </p>

              <ul className="space-y-2 pt-1 text-sm text-zinc-300">
                {[
                  "HTTPOnly JWT protection on every booking & studio mutation",
                  "Automated overlap shield preventing schedule collisions",
                  "Downloadable official PDF booking receipts",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <CheckCircle2 className="size-4 shrink-0 text-amber-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-3">
                <Button
                  size="lg"
                  className="h-11 rounded-xl bg-amber-500 px-6 font-bold text-zinc-950 hover:bg-amber-400"
                  render={<Link href="/add-studio" />}
                >
                  List Your Studio
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-11 rounded-xl border-zinc-700 bg-white/5 px-6 text-zinc-100 hover:bg-white/10 hover:text-white"
                  render={<Link href="/about" />}
                >
                  Learn About Safety
                </Button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {GUARANTEES.map((g) => (
                <div
                  key={g.title}
                  className="rounded-2xl border border-zinc-800/90 bg-zinc-900/75 p-6 backdrop-blur-sm transition-colors hover:border-amber-500/40"
                >
                  <div className="mb-4 flex size-12 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10">
                    {g.icon}
                  </div>
                  <h3 className="text-base font-bold text-white">{g.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {g.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
