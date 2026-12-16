import React from "react";

interface StudioSpaceLogoProps {
  size?: "sm" | "md" | "lg";
  iconOnly?: boolean;
  showTagline?: boolean;
  className?: string;
  spin?: boolean;
}

export function StudioSpaceMark({
  className = "size-10",
  spin = false,
}: {
  className?: string;
  spin?: boolean;
}) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 via-amber-500 to-orange-600 p-[1.5px] shadow-[0_4px_16px_-2px_rgba(245,158,11,0.5)] ${className}`}
    >
      <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[10.5px] bg-zinc-950">
        {/* Subtle studio spotlight glow */}
        <span className="pointer-events-none absolute -top-2 -left-2 size-7 rounded-full bg-amber-400/30 blur-md" />
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`h-[78%] w-[78%] ${spin ? "animate-spin" : ""}`}
          style={spin ? { animationDuration: "2.4s" } : undefined}
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="ss-aperture-grad"
              x1="4"
              y1="4"
              x2="32"
              y2="32"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>

          {/* Outer viewfinder frame corners */}
          <path
            d="M5 11V7.5C5 6.12 6.12 5 7.5 5H11M25 5H28.5C29.88 5 31 6.12 31 7.5V11M31 25V28.5C31 29.88 29.88 31 28.5 31H25M11 31H7.5C6.12 31 5 29.88 5 28.5V25"
            stroke="url(#ss-aperture-grad)"
            strokeWidth="1.9"
            strokeLinecap="round"
          />

          {/* Precision lens outer ring */}
          <circle
            cx="18"
            cy="18"
            r="9.2"
            stroke="url(#ss-aperture-grad)"
            strokeWidth="1.75"
          />

          {/* 6-blade geometric studio aperture */}
          <path
            d="M18 8.8L21.8 14.5M26 13.4L19.6 15.2M26 22.6L21 17.8M18 27.2L14.2 21.5M10 22.6L16.4 20.8M10 13.4L15 18.2"
            stroke="url(#ss-aperture-grad)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Center spotlight core */}
          <circle cx="18" cy="18" r="3.1" fill="url(#ss-aperture-grad)" />
          <circle cx="18" cy="18" r="1.3" fill="#09090B" />

          {/* Tiny studio REC / highlight glint */}
          <circle cx="27.2" cy="8.8" r="1.4" fill="#FBBF24" />
        </svg>
      </span>
    </span>
  );
}

export function StudioSpaceLogo({
  size = "md",
  iconOnly = false,
  showTagline = false,
  className = "",
  spin = false,
}: StudioSpaceLogoProps) {
  const markSize =
    size === "sm"
      ? "size-8"
      : size === "lg"
      ? "size-12"
      : "size-9.5";

  const textSize =
    size === "sm"
      ? "text-base"
      : size === "lg"
      ? "text-2xl"
      : "text-xl";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <StudioSpaceMark
        className={`${markSize} transition-transform duration-300 group-hover:scale-105`}
        spin={spin}
      />

      {!iconOnly && (
        <span className="flex flex-col leading-none">
          <span className={`font-extrabold tracking-tight ${textSize}`}>
            <span className="text-foreground">Studio</span>
            <span className="bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 bg-clip-text text-transparent">
              Space
            </span>
          </span>
          {showTagline && (
            <span className="mt-0.5 text-[9.5px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              Creative Studios
            </span>
          )}
        </span>
      )}
    </span>
  );
}
