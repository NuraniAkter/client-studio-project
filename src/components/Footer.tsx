"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { STUDIO_CATEGORIES } from "@/types/studio";
import { StudioSpaceLogo } from "@/components/StudioSpaceLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function XBrandIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    toast.success("Subscribed to StudioSpace creator dispatches!");
    setEmail("");
  };

  return (
    <footer className="border-t border-border bg-card text-card-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Mission */}
          <div className="space-y-4">
            <Link href="/" className="group inline-flex items-center">
              <StudioSpaceLogo size="md" showTagline />
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              The peer-to-peer creative workspace marketplace connecting filmmakers,
              photographers, podcasters, and musicians with turnkey production studios
              and transparent hourly booking.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow StudioSpace on X"
                className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-amber-500/60 hover:text-foreground"
              >
                <XBrandIcon className="size-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow StudioSpace on Instagram"
                className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-amber-500/60 hover:text-foreground"
              >
                <InstagramIcon className="size-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow StudioSpace on YouTube"
                className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-amber-500/60 hover:text-foreground"
              >
                <YoutubeIcon className="size-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-foreground">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="transition-colors hover:text-amber-500">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/studios" className="transition-colors hover:text-amber-500">
                  Explore Studios
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="transition-colors hover:text-amber-500">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-amber-500">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/add-studio" className="transition-colors hover:text-amber-500">
                  Host Your Space
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Studio Categories */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-foreground">
              Popular Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {STUDIO_CATEGORIES.map((cat) => (
                <li key={cat.value}>
                  <Link
                    href={`/studios?category=${encodeURIComponent(cat.value)}`}
                    className="transition-colors hover:text-amber-500"
                  >
                    {cat.cardTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-wider uppercase text-foreground">
              Creator Dispatch
            </h3>
            <p className="text-sm text-muted-foreground">
              Get weekly spotlights on newly opened sound stages, gear discounts, and
              production guides.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input
                type="email"
                placeholder="you@studio.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-9"
              />
              <Button
                type="submit"
                size="sm"
                className="h-9 bg-amber-500 px-3 text-zinc-950 hover:bg-amber-400"
                aria-label="Subscribe to newsletter"
              >
                <ArrowRight className="size-4" />
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © 2026 StudioSpace Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-foreground">
              Terms of Service
            </Link>
            <Link href="/about" className="hover:text-foreground">
              Host Liability Policy
            </Link>
            <Link href="/how-it-works" className="hover:text-foreground">
              Booking Guidelines
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
