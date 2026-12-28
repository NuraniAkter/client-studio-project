"use client";

import React, { useEffect, useState } from "react";
import {
  UploadCloud,
  Link2,
  Loader2,
  ExternalLink,
  ImagePlus,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";
import { StudioImage } from "@/components/StudioImage";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface ImageUploaderProps {
  imageUrl: string;
  onImageUrlChange: (url: string) => void;
  gallery?: string[];
  onGalleryChange?: (urls: string[]) => void;
}

function PreviewImage({ url }: { url: string }) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading"
  );

  if (status === "error") {
    return (
      <div className="flex h-48 w-full flex-col items-center justify-center gap-1.5 px-6 text-center">
        <p className="text-sm font-medium text-destructive">
          Couldn&apos;t load this image URL.
        </p>
        <p className="text-xs text-muted-foreground">
          Use a direct image link (e.g. https://i.postimg.cc/.../photo.jpg) or
          upload a file above.
        </p>
      </div>
    );
  }

  return (
    <>
      {status === "loading" && (
        <div className="flex h-48 w-full items-center justify-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-5 animate-spin text-amber-500" />
          Loading image preview...
        </div>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url}
        alt="Studio preview"
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        className={status === "loaded" ? "h-48 w-full object-cover" : "hidden"}
      />
    </>
  );
}

export function ImageUploader({
  imageUrl,
  onImageUrlChange,
  gallery = [],
  onGalleryChange,
}: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [extraUrl, setExtraUrl] = useState("");
  const [previewUrl, setPreviewUrl] = useState(imageUrl.trim());

  useEffect(() => {
    const timer = setTimeout(() => setPreviewUrl(imageUrl.trim()), 300);
    return () => clearTimeout(timer);
  }, [imageUrl]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please choose a valid image file (PNG, JPG, WEBP).");
      return;
    }

    if (file.size > 6 * 1024 * 1024) {
      toast.error("Image file must be under 6MB.");
      return;
    }

    setUploading(true);
    try {
      const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      const data = await apiFetch<{ url: string; provider?: string }>(
        "/api/upload",
        {
          method: "POST",
          body: JSON.stringify({
            fileName: file.name,
            mimeType: file.type,
            base64Data,
          }),
        }
      );
      if (!data.url) {
        throw new Error("Upload failed");
      }

      onImageUrlChange(data.url);
      if (onGalleryChange && !gallery.includes(data.url)) {
        onGalleryChange([data.url, ...gallery]);
      }
      toast.success(
        data.provider === "postimage"
          ? "Uploaded to PostImage!"
          : "Studio image uploaded & hosted!"
      );
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Upload failed. You can also paste a PostImage URL below."
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleAddGalleryUrl = () => {
    if (!extraUrl.trim() || !onGalleryChange) return;
    if (!gallery.includes(extraUrl.trim())) {
      onGalleryChange([...gallery, extraUrl.trim()]);
      toast.success("Added image to studio gallery.");
    }
    setExtraUrl("");
  };

  const handleRemoveGallery = (url: string) => {
    if (!onGalleryChange) return;
    onGalleryChange(gallery.filter((item) => item !== url));
  };

  return (
    <div className="space-y-4 rounded-xl border border-border bg-muted/25 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <Label className="text-sm font-semibold">
            Studio Cover Image (PostImage / Direct Upload)
          </Label>
          <p className="text-xs text-muted-foreground">
            Upload a local photo or paste a direct URL from PostImage.
          </p>
        </div>
        <a
          href="https://postimages.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-amber-600 hover:underline dark:text-amber-400"
        >
          Open PostImage
          <ExternalLink className="size-3" />
        </a>
      </div>

      {/* Drag/File Upload Box */}
      <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-background/70 px-4 py-6 text-center transition-colors hover:border-amber-500/70">
        {uploading ? (
          <>
            <Loader2 className="size-7 animate-spin text-amber-500" />
            <span className="text-sm font-medium">Uploading studio photo...</span>
          </>
        ) : (
          <>
            <UploadCloud className="size-7 text-amber-500" />
            <span className="text-sm font-medium">
              Click to upload studio image (PNG, JPG, WEBP)
            </span>
            <span className="text-xs text-muted-foreground">
              Max 6MB • Syncs directly into studio listing
            </span>
          </>
        )}
        <input
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          disabled={uploading}
          className="sr-only"
        />
      </label>

      {/* Direct PostImage URL Input */}
      <div className="space-y-1.5">
        <Label htmlFor="studio-image-url" className="text-xs">
          Image URL (e.g. https://i.postimg.cc/...)
        </Label>
        <div className="relative">
          <Link2 className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="studio-image-url"
            type="url"
            placeholder="https://i.postimg.cc/..."
            value={imageUrl}
            onChange={(e) => onImageUrlChange(e.target.value)}
            className="h-10 pl-9"
            required
          />
        </div>
      </div>

      {/* Live Preview */}
      {previewUrl && (
        <div className="overflow-hidden rounded-xl border border-border bg-background">
          <PreviewImage key={previewUrl} url={previewUrl} />
        </div>
      )}

      {/* Optional Additional Gallery Photos */}
      {onGalleryChange && (
        <div className="space-y-2 border-t border-border pt-3">
          <Label className="text-xs font-medium">
            Additional Gallery Images (Optional, for carousel)
          </Label>
          <div className="flex gap-2">
            <Input
              type="url"
              placeholder="Paste another PostImage URL..."
              value={extraUrl}
              onChange={(e) => setExtraUrl(e.target.value)}
              className="h-9"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleAddGalleryUrl}
              className="h-9 gap-1"
            >
              <ImagePlus className="size-3.5" />
              Add
            </Button>
          </div>
          {gallery.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {gallery.map((url) => (
                <div
                  key={url}
                  className="group relative h-16 w-24 overflow-hidden rounded-lg border border-border"
                >
                  <StudioImage
                    src={url}
                    alt="Gallery thumbnail"
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveGallery(url)}
                    aria-label="Remove gallery photo"
                    className="absolute top-1 right-1 flex size-5 items-center justify-center rounded-full bg-black/70 text-white opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <X className="size-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
