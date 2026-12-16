"use client";

import React from "react";

export const STUDIO_IMAGE_FALLBACK = "/studio-placeholder.svg";

interface StudioImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> {
  src?: string | null;
  fallbackSrc?: string;
}

/**
 * Studio image with a graceful fallback when the URL is empty or fails to load.
 */
export function StudioImage({
  src,
  alt,
  fallbackSrc = STUDIO_IMAGE_FALLBACK,
  onError,
  ...props
}: StudioImageProps) {
  const [failedSrc, setFailedSrc] = React.useState<string | null>(null);
  const normalizedSrc = (src || "").trim();
  const resolvedSrc =
    normalizedSrc && failedSrc !== normalizedSrc ? normalizedSrc : fallbackSrc;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...props}
      src={resolvedSrc}
      alt={alt || "Studio image"}
      onError={(event) => {
        if (normalizedSrc && failedSrc !== normalizedSrc) {
          setFailedSrc(normalizedSrc);
        }
        onError?.(event);
      }}
    />
  );
}
