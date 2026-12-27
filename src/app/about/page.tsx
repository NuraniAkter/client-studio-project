import React from "react";
import Link from "next/link";
import {
  Aperture,
  ShieldCheck,
  Users,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Camera,
  Clapperboard,
  Mic,
  Music,
  Palette,
  Quote,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const ABOUT_STATS = [
  { value: "50+", label: "Creative Hubs" },
  { value: "100%", label: "Verified Profiles" },
  { value: "0%", label: "Double-Booking Rate" },
  { value: "24/7", label: "Crew & Host Support" },
];

const DISCIPLINES = [
  { name: "Photo Studios", icon: <Camera className="size-4 text-amber-500" /> },
  { name: "Sound Stages", icon: <Clapperboard className="size-4 text-amber-500" /> },
  { name: "Podcast Lounges", icon: <Mic className="size-4 text-amber-500" /> },
  { name: "Music Suites", icon: <Music className="size-4 text-amber-500" /> },
  { name: "Art Workshops", icon: <Palette className="size-4 text-amber-500" /> },
];

export default function AboutPage() {
  return (
    <div className="studio-spotlight-bg">
      {/* Editorial Hero Section */}
      <section className="border-b border-border/80 bg-card/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                <Aperture className="size-3.5" />
                About StudioSpace
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl leading-[1.1]">
                Unlocking{" "}
                <span className="bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 bg-clip-text text-transparent">
                  World-Class
                </span>{" "}
                Production Spaces for Every Creator
              </h1>
              <p className="text-base leading-relaxed text-muted-foreground">
                StudioSpace was built on a clear mission: independent
                filmmakers, photographers, podcasters, and musicians deserve
                transparent, reliable hourly access to professional spaces—while
                boutique studio owners deserve effortless income from idle
                hours.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  size="lg"
                  className="h-11 rounded-xl bg-amber-500 px-6 font-bold text-zinc-950 hover:bg-amber-400"
                  render={<Link href="/studios" />}
                >
                  Browse Studios
                  <ArrowRight className="size-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-11 rounded-xl px-6 font-semibold"
                  render={<Link href="/how-it-works" />}
                >
                  See How It Works
                </Button>
              </div>
            </div>

            {/* Dual Visual Showcase */}
            <div className="relative lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-border shadow-xl">
                {/* Background image instead of <img>: React preloads <img> from the prefetched /about RSC payload, which logs an unused-preload warning on every other page. */}
                <div
                  role="img"
                  aria-label="Film crew on production studio stage"
                  className="h-80 w-full bg-cover bg-center sm:h-[400px]"
                  style={{
                    backgroundImage:
                      "url(https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=85)",
                  }}
                />
              </div>
              <div className="mt-4 grid grid-cols-4 gap-3 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-6 sm:left-6 rounded-2xl border border-border bg-card/95 p-4 shadow-lg backdrop-blur-md">
                {ABOUT_STATS.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-lg font-extrabold text-amber-500 sm:text-xl">
                      {stat.value}
                    </p>
                    <p className="text-[11px] font-medium text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 space-y-16">
        {/* Quote & Disciplines */}
        <div className="grid gap-8 rounded-3xl border border-border bg-card p-8 shadow-xs lg:grid-cols-12 lg:items-center">
          <div className="space-y-3 lg:col-span-7">
            <Quote className="size-8 text-amber-500/60" />
            <p className="text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
              &ldquo;Great creative work shouldn&apos;t wait on week-long quote
              emails. Scout the rig, check the calendar, book the hours, and
              start rolling.&rdquo;
            </p>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              StudioSpace Founding Principle
            </p>
          </div>
          <div className="space-y-3 border-t border-border pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-500">
              Disciplines We Power
            </p>
            <div className="flex flex-wrap gap-2">
              {DISCIPLINES.map((d) => (
                <span
                  key={d.name}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-muted/40 px-3.5 py-2 text-xs font-semibold"
                >
                  {d.icon}
                  {d.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Core Pillars */}
        <div>
          <div className="mb-8 text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-500">
              Why Creators Choose Us
            </span>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight">
              Built on Transparency &amp; Precision
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-border/80 bg-card p-7 shadow-xs transition-all hover:-translate-y-1 hover:border-amber-500/50">
              <div className="flex size-12 items-center justify-center rounded-xl bg-amber-500/15">
                <Users className="size-6 text-amber-500" />
              </div>
              <h3 className="mt-5 text-lg font-bold">Creator-First Community</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Designed equally for solo portrait photographers, indie podcast
                networks, and multi-department commercial cinema crews.
              </p>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-7 shadow-xs transition-all hover:-translate-y-1 hover:border-amber-500/50">
              <div className="flex size-12 items-center justify-center rounded-xl bg-amber-500/15">
                <ShieldCheck className="size-6 text-amber-500" />
              </div>
              <h3 className="mt-5 text-lg font-bold">Host Guarantee</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Clear security deposits, verified user authentication, and strict
                overlap prevention keep every studio schedule conflict-free.
              </p>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-7 shadow-xs transition-all hover:-translate-y-1 hover:border-amber-500/50">
              <div className="flex size-12 items-center justify-center rounded-xl bg-amber-500/15">
                <Sparkles className="size-6 text-amber-500" />
              </div>
              <h3 className="mt-5 text-lg font-bold">Zero Guesswork Pricing</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Inspect exact hourly rates, capacity limits, included gear, and
                downloadable PDF invoices before shoot day arrives.
              </p>
            </div>
          </div>
        </div>

        {/* Trust & Safety Standards */}
        <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-8 text-white shadow-xl sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-2 lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                Security &amp; Reliability
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Our Trust &amp; Safety Standards
              </h2>
              <p className="text-sm text-zinc-400">
                Every route, mutation, and reservation runs through audited
                authentication and conflict checks.
              </p>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
              {[
                "Verified BetterAuth & Google OAuth creator identities",
                "HTTPOnly JWT cookie protection on all studio mutations",
                "Automatic overlap prevention against Confirmed reservations",
                "Downloadable official PDF booking receipts for accounting",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 text-sm text-zinc-200"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-amber-400" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
