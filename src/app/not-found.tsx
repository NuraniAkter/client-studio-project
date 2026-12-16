import React from "react";
import Link from "next/link";
import { Home, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-14rem)] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      {/* Creative Studio Clapperboard & Spotlight SVG Illustration */}
      <svg
        viewBox="0 0 280 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mb-8 h-44 w-64"
        aria-hidden="true"
      >
        <circle cx="140" cy="90" r="78" className="fill-amber-500/10" />
        {/* Spotlight cone */}
        <path
          d="M52 38L190 148H86L42 52L52 38Z"
          className="fill-amber-400/15"
        />
        {/* Clapperboard base */}
        <rect
          x="84"
          y="64"
          width="116"
          height="78"
          rx="10"
          className="fill-zinc-900 stroke-amber-500"
          strokeWidth="2.5"
        />
        {/* Clapperboard top */}
        <path
          d="M82 56L198 38L202 54L86 72L82 56Z"
          className="fill-amber-500"
        />
        <path d="M104 52L116 67" stroke="#18181b" strokeWidth="4" />
        <path d="M134 48L146 63" stroke="#18181b" strokeWidth="4" />
        <path d="M164 43L176 58" stroke="#18181b" strokeWidth="4" />
        {/* 404 text on slate */}
        <text
          x="142"
          y="108"
          textAnchor="middle"
          fill="#f59e0b"
          fontSize="28"
          fontWeight="bold"
          fontFamily="monospace"
        >
          404
        </text>
        <text
          x="142"
          y="126"
          textAnchor="middle"
          fill="#a1a1aa"
          fontSize="10"
          fontFamily="sans-serif"
        >
          SCENE NOT FOUND
        </text>
      </svg>

      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Cut! This Studio Scene Doesn&apos;t Exist
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted-foreground sm:text-base">
        The stage, studio listing, or route you are looking for may have moved
        or wrapped production.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button
          size="lg"
          className="bg-amber-500 font-semibold text-zinc-950 hover:bg-amber-400"
          render={<Link href="/" />}
        >
          <Home className="size-4" />
          Return to Home
        </Button>
        <Button
          size="lg"
          variant="outline"
          render={<Link href="/studios" />}
        >
          <Search className="size-4" />
          Explore Studios
        </Button>
      </div>
    </div>
  );
}
