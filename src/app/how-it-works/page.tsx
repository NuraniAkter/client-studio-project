"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  Clock,
  Zap,
  Sparkles,
  ShieldCheck,
  CalendarCheck,
  ArrowRight,
  Building2,
  Camera,
  FileText,
  Lock,
  CheckCircle2,
  UploadCloud,
  DollarSign,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const CREATOR_STEPS = [
  {
    step: "01",
    title: "Discover Curated Spaces",
    detail:
      "Filter photo cyc walls, film sound stages, podcast lounges, music suites, and art workshops by location, capacity, and included gear.",
    highlights: ["Category & city search", "Hourly rate & gear specs"],
    icon: <Search className="size-6 text-amber-500" />,
  },
  {
    step: "02",
    title: "Check Live Shoot Slots",
    detail:
      "Inspect already-confirmed reservations on your chosen date so your production schedule never overlaps with another crew.",
    highlights: ["Real-time availability", "Overlap protection engine"],
    icon: <Clock className="size-6 text-amber-500" />,
  },
  {
    step: "03",
    title: "Reserve Transparently",
    detail:
      "Submit your booking request with exact hourly math and clearly itemized refundable security deposits—no surprise fees.",
    highlights: ["Instant cost breakdown", "Pending → Confirmed tracking"],
    icon: <Zap className="size-6 text-amber-500" />,
  },
  {
    step: "04",
    title: "Download Invoice & Produce",
    detail:
      "Once confirmed by your host, download your official PDF production invoice and step onto set ready to create.",
    highlights: ["One-click PDF receipt", "Verified host support"],
    icon: <Sparkles className="size-6 text-amber-500" />,
  },
];

const HOST_STEPS = [
  {
    step: "01",
    title: "Publish Your Studio",
    detail:
      "Upload crisp photos via PostImage, list your cyclorama walls or audio gear, and set your hourly rate and security deposit.",
    highlights: ["PostImage upload support", "Custom amenity tags"],
    icon: <UploadCloud className="size-6 text-amber-500" />,
  },
  {
    step: "02",
    title: "Review Incoming Requests",
    detail:
      "Track pending booking requests directly in your Host Dashboard with creator profiles, crew notes, and shoot hours.",
    highlights: ["JWT-protected host portal", "Full booking visibility"],
    icon: <CalendarCheck className="size-6 text-amber-500" />,
  },
  {
    step: "03",
    title: "Confirm Without Collisions",
    detail:
      "Approve bookings with one click—our conflict engine automatically prevents confirming overlapping time slots.",
    highlights: ["409 Conflict guard", "Status lifecycle control"],
    icon: <ShieldCheck className="size-6 text-amber-500" />,
  },
  {
    step: "04",
    title: "Earn From Idle Hours",
    detail:
      "Track confirmed studio revenue in real time and turn downtime between commercial shoots into recurring income.",
    highlights: ["Live revenue analytics", "$1M Host Guarantee"],
    icon: <DollarSign className="size-6 text-amber-500" />,
  },
];

export default function HowItWorksPage() {
  const [activeTrack, setActiveTrack] = useState<"creator" | "host">("creator");
  const steps = activeTrack === "creator" ? CREATOR_STEPS : HOST_STEPS;

  return (
    <div className="studio-spotlight-bg">
      {/* Hero Header */}
      <section className="border-b border-border/80 bg-card/40">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            <Camera className="size-3.5" />
            Platform Workflow
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            How{" "}
            <span className="bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 bg-clip-text text-transparent">
              StudioSpace
            </span>{" "}
            Works
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Engineered for filmmakers, photographers, podcasters, and studio
            owners to eliminate friction, hidden fees, and scheduling conflicts.
          </p>

          {/* Interactive Role Track Toggle */}
          <div className="mt-8 inline-flex rounded-2xl border border-border bg-card p-1.5 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveTrack("creator")}
              className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                activeTrack === "creator"
                  ? "bg-amber-500 text-zinc-950 shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              For Creators &amp; Crews
            </button>
            <button
              type="button"
              onClick={() => setActiveTrack("host")}
              className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                activeTrack === "host"
                  ? "bg-amber-500 text-zinc-950 shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              For Studio Hosts
            </button>
          </div>
        </div>
      </section>

      {/* Steps Grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {steps.map((item) => (
            <div
              key={item.step}
              className="group relative overflow-hidden rounded-2xl border border-border/80 bg-card p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/60 hover:shadow-md"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex size-13 items-center justify-center rounded-2xl border border-amber-500/25 bg-amber-500/15">
                  {item.icon}
                </div>
                <span className="font-mono text-4xl font-black text-muted-foreground/20 transition-colors group-hover:text-amber-500/40">
                  {item.step}
                </span>
              </div>

              <h2 className="text-xl font-bold">{item.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {item.detail}
              </p>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-border/70 pt-4">
                {item.highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground"
                  >
                    <CheckCircle2 className="size-3.5 text-amber-500" />
                    {h}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Built-in Safeguards Strip */}
        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-6">
            <Lock className="size-6 text-amber-500" />
            <h3 className="mt-3 font-bold">HTTPOnly JWT Security</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Every listing mutation and booking request is verified server-side
              using signed JWTs stored in HTTPOnly cookies.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <ShieldCheck className="size-6 text-emerald-500" />
            <h3 className="mt-3 font-bold">Zero Double-Bookings</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Time intervals are checked against confirmed bookings in MongoDB
              before saving, blocking collisions automatically.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <FileText className="size-6 text-sky-500" />
            <h3 className="mt-3 font-bold">Instant PDF Invoices</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Download itemized PDF production receipts for any Confirmed or
              Completed reservation right from My Bookings.
            </p>
          </div>
        </div>

        {/* Bottom Cinema CTA Banner */}
        <div className="mt-14 relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-8 text-white shadow-xl sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-0 size-72 rounded-full bg-amber-500/20 blur-3xl"
          />
          <div className="relative grid gap-6 md:grid-cols-12 md:items-center">
            <div className="space-y-2 md:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                Ready for Roll Camera?
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Book Your Next Shoot or Monetize Your Studio
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                Jump into the directory to reserve hourly spaces or publish your
                own creative workspace in under five minutes.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
              <Button
                size="lg"
                className="h-11 rounded-xl bg-amber-500 px-6 font-bold text-zinc-950 hover:bg-amber-400"
                render={<Link href="/studios" />}
              >
                <CalendarCheck className="size-4" />
                Explore Studios
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 rounded-xl border-zinc-700 bg-white/5 px-6 text-white hover:bg-white/10 hover:text-white"
                render={<Link href="/add-studio" />}
              >
                <Building2 className="size-4 text-amber-400" />
                Host Your Space
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
