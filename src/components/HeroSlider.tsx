"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import type { Swiper as SwiperInstance } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  PlusCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const HERO_SLIDES = [
  {
    id: "01",
    shortTitle: "Photo Lofts",
    badge: "Photography & Editorial",
    headline: "Book Turnkey Cyclorama & Daylight",
    highlight: "Photo Studios",
    subtext:
      "Reserve pre-lit infinity walls, Profoto strobe kits, and sunlit architectural lofts by the hour with transparent pricing.",
    specTitle: "Lumiere Cyclorama Loft",
    spec: "2,400 sq ft • 22ft Infinity Cyc Wall",
    tags: ["Profoto D2", "Motorized Blackout", "Freight Elevator"],
    location: "SoHo, New York",
    capacity: "Up to 15",
    rating: "4.9",
    rate: "$120/hr",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1800&q=85",
  },
  {
    id: "02",
    shortTitle: "Film Stages",
    badge: "Cinema & Commercial",
    headline: "Soundproof Film Stages Ready for Your",
    highlight: "Next Production",
    subtext:
      "Step onto pre-rigged DMX lighting grids, 30ft chroma green walls, and drive-in bays vetted by working directors.",
    specTitle: "Apex Cinema Sound Stage A",
    spec: "4,000 sq ft • 400A 3-Phase Tie-In",
    tags: ["DMX Grid", "30ft Green Screen", "Video Village"],
    location: "Culver City, LA",
    capacity: "Up to 35",
    rating: "4.9",
    rate: "$240/hr",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1800&q=85",
  },
  {
    id: "03",
    shortTitle: "Podcast & Audio",
    badge: "Audio & Multi-Cam Podcast",
    headline: "Record Broadcast Podcasts & Analog",
    highlight: "Music Sessions",
    subtext:
      "Walk into acoustically treated suites stocked with Shure SM7B chains, Sony FX3 4K switchers, and SSL mastering consoles.",
    specTitle: "EchoVault 4K Podcast Lounge",
    spec: "Multi-Cam 4K • Broadcast Acoustics",
    tags: ["Rodecaster Pro II", "Shure SM7B", "3x Cinema Cams"],
    location: "Austin & Nashville",
    capacity: "Up to 8",
    rating: "4.8",
    rate: "$75/hr",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1800&q=85",
  },
  {
    id: "04",
    shortTitle: "Host & Earn",
    badge: "Host Guarantee • $1M Shield",
    headline: "Turn Studio Downtime Into Steady",
    highlight: "Creator Revenue",
    subtext:
      "List your creative space in minutes, prevent double-bookings automatically, and stay protected on every shoot day.",
    specTitle: "StudioSpace Host Network",
    spec: "Overlap Protection • Verified Crews",
    tags: ["0% Platform Fee", "PDF Invoices", "$1M Liability"],
    location: "50+ Creative Cities",
    capacity: "Any Studio Size",
    rating: "5.0",
    rate: "Host Free",
    image:
      "https://images.unsplash.com/photo-1598653222000-6b7b7a552625?auto=format&fit=crop&w=1800&q=85",
  },
];

export function HeroSlider() {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative w-full overflow-hidden bg-zinc-950">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={750}
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        loop
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
        }}
        className="h-[460px] sm:h-[500px] lg:h-[520px] w-full"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = activeIndex === idx;
          return (
            <SwiperSlide key={slide.id} className="h-full w-full">
              <div className="relative h-[460px] sm:h-[500px] lg:h-[520px] w-full overflow-hidden">
                {/* Background image positioned absolutely so centered text sits over it */}
                <img
                  src={slide.image}
                  alt={`${slide.headline} ${slide.highlight}`}
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[6000ms] ease-out ${
                    isActive ? "scale-105" : "scale-100"
                  }`}
                />

                {/* Cinematic lighting vignettes */}
                <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/92 via-zinc-950/75 to-zinc-950/45" />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-transparent to-zinc-950/45" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 left-1/3 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl"
                />

                {/* Centered Middle Hero Design */}
                <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 pb-14 sm:px-6 lg:px-8 lg:pb-16">
                  <div className="grid w-full items-center gap-8 lg:grid-cols-12">
                    {/* Main Headline & CTAs */}
                    <div className="space-y-4 text-white lg:col-span-7 xl:col-span-8">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/15 px-3.5 py-1 text-xs font-semibold tracking-wider uppercase text-amber-300 backdrop-blur-md">
                          <span className="size-1.5 animate-pulse rounded-full bg-amber-400" />
                          <Sparkles className="size-3.5" />
                          {slide.badge}
                        </span>
                        <span className="hidden sm:inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-zinc-300 backdrop-blur-md">
                          Scene {slide.id} / 0{HERO_SLIDES.length}
                        </span>
                      </div>

                      <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl leading-[1.08]">
                        {slide.headline}{" "}
                        <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                          {slide.highlight}
                        </span>
                      </h1>

                      <p className="max-w-xl text-sm leading-relaxed text-zinc-200 sm:text-base">
                        {slide.subtext}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <Button
                          size="lg"
                          className="h-11 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 px-6 text-sm font-bold text-zinc-950 shadow-[0_10px_28px_-6px_rgba(245,158,11,0.65)] transition-all hover:scale-[1.02] hover:from-amber-300 hover:to-amber-400"
                          render={<Link href="/studios" />}
                        >
                          Explore Studios
                          <ArrowRight className="size-4" />
                        </Button>
                        <Button
                          size="lg"
                          variant="outline"
                          className="h-11 rounded-xl border-white/25 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-amber-400/70 hover:bg-white/15 hover:text-white"
                          render={<Link href="/studios" />}
                        >
                          <PlusCircle className="size-4 text-amber-400" />
                          Host Your Space
                        </Button>
                      </div>
                    </div>

                    {/* Right Glassmorphic Studio Spotlight Card */}
                    <div className="hidden lg:col-span-5 xl:col-span-4 lg:flex lg:justify-end">
                      <div className="w-full max-w-[320px] overflow-hidden rounded-2xl border border-white/15 bg-zinc-950/75 p-4 text-white shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] backdrop-blur-xl">
                        <div className="relative h-28 w-full overflow-hidden rounded-xl">
                          <img
                            src={slide.image}
                            alt={slide.specTitle}
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                          <span className="absolute top-2 left-2 rounded-full border border-white/20 bg-zinc-950/75 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300 backdrop-blur-md">
                            {slide.rate}
                          </span>
                          <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full border border-white/20 bg-zinc-950/75 px-2 py-0.5 text-[11px] font-semibold text-amber-400 backdrop-blur-md">
                            <Star className="size-3 fill-amber-400 text-amber-400" />
                            {slide.rating}
                          </span>
                        </div>

                        <div className="mt-3 space-y-2 px-0.5">
                          <div>
                            <p className="text-sm font-bold leading-snug text-white">
                              {slide.specTitle}
                            </p>
                            <p className="mt-0.5 text-[11px] font-medium text-amber-300/90">
                              {slide.spec}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {slide.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-zinc-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[11px] text-zinc-300">
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="size-3 text-amber-400" />
                              {slide.location}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Users className="size-3 text-amber-400" />
                              {slide.capacity}
                            </span>
                          </div>

                          <div className="flex items-center justify-between text-[11px] text-zinc-400">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="size-3 text-amber-400" />
                              Live Slots
                            </span>
                            <span className="inline-flex items-center gap-1 text-emerald-400">
                              <ShieldCheck className="size-3" />
                              Verified Host
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Bottom Interactive Scene Dock & Arrows */}
      <div className="pointer-events-none absolute inset-x-0 bottom-3.5 z-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="pointer-events-auto flex flex-1 items-center gap-2 overflow-x-auto pb-0.5">
            {HERO_SLIDES.map((slide, idx) => {
              const active = activeIndex === idx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => swiperRef.current?.slideToLoop(idx)}
                  className={`group flex shrink-0 items-center gap-2 rounded-xl border px-3 py-1.5 text-left transition-all backdrop-blur-md ${
                    active
                      ? "border-amber-400/80 bg-zinc-950/90 text-white shadow-lg"
                      : "border-white/15 bg-zinc-950/50 text-zinc-300 hover:border-amber-400/40 hover:bg-zinc-950/75"
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.shortTitle}
                    className="hidden h-6 w-9 rounded-md object-cover sm:block"
                  />
                  <div>
                    <p className="font-mono text-[9px] font-semibold text-amber-400">
                      {slide.id}
                    </p>
                    <p className="text-[11px] font-semibold leading-tight">
                      {slide.shortTitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pointer-events-auto hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous slide"
              className="flex size-9 items-center justify-center rounded-full border border-white/20 bg-zinc-950/65 text-white backdrop-blur-md transition-all hover:border-amber-400/70 hover:bg-zinc-900"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next slide"
              className="flex size-9 items-center justify-center rounded-full border border-white/20 bg-zinc-950/65 text-white backdrop-blur-md transition-all hover:border-amber-400/70 hover:bg-zinc-900"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
