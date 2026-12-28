"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Check } from "lucide-react";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";
import {
  AMENITY_OPTIONS,
  STUDIO_CATEGORIES,
  type Studio,
} from "@/types/studio";
import { ImageUploader } from "@/components/ImageUploader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function canLoadImage(url: string) {
  return new Promise<boolean>((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

interface StudioFormProps {
  mode: "create" | "edit";
  userName: string;
  userEmail: string;
  initialStudio?: Studio;
}

export function StudioForm({
  mode,
  userName,
  userEmail,
  initialStudio,
}: StudioFormProps) {
  const router = useRouter();

  const [title, setTitle] = useState(initialStudio?.title || "");
  const [category, setCategory] = useState(
    initialStudio?.category || "Photo Studio"
  );
  const [hourlyRate, setHourlyRate] = useState(
    initialStudio ? String(initialStudio.hourlyRate) : ""
  );
  const [securityDeposit, setSecurityDeposit] = useState(
    initialStudio ? String(initialStudio.securityDeposit) : "150"
  );
  const [maxCapacity, setMaxCapacity] = useState(
    initialStudio ? String(initialStudio.maxCapacity) : "10"
  );
  const [location, setLocation] = useState(initialStudio?.location || "");
  const [imageUrl, setImageUrl] = useState(initialStudio?.imageUrl || "");
  const [gallery, setGallery] = useState<string[]>(
    initialStudio?.gallery || []
  );
  const [amenities, setAmenities] = useState<string[]>(
    initialStudio?.amenities || ["High-Speed Wi-Fi", "Climate Control"]
  );
  const [customAmenity, setCustomAmenity] = useState("");
  const [overview, setOverview] = useState(initialStudio?.overview || "");
  const [submitting, setSubmitting] = useState(false);

  const toggleAmenity = (item: string) => {
    setAmenities((prev) =>
      prev.includes(item) ? prev.filter((a) => a !== item) : [...prev, item]
    );
  };

  const handleAddCustomAmenity = () => {
    const trimmed = customAmenity.trim();
    if (!trimmed) return;
    if (!amenities.includes(trimmed)) {
      setAmenities((prev) => [...prev, trimmed]);
    }
    setCustomAmenity("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !location.trim() || !imageUrl.trim() || !overview.trim()) {
      toast.error("Please fill in all required studio fields.");
      return;
    }

    if (Number(hourlyRate) <= 0) {
      toast.error("Hourly rate must be greater than $0.");
      return;
    }

    if (!(await canLoadImage(imageUrl.trim()))) {
      toast.error(
        "Cover image couldn't be loaded. Paste a direct image link or upload a file."
      );
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        title: title.trim(),
        category,
        hourlyRate: Number(hourlyRate),
        securityDeposit: Number(securityDeposit || 0),
        maxCapacity: Number(maxCapacity || 1),
        location: location.trim(),
        imageUrl: imageUrl.trim(),
        gallery,
        amenities,
        overview: overview.trim(),
      };

      if (mode === "create") {
        const res = await apiFetch<{ message: string }>("/api/studios", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast.success(res.message || "Studio listed successfully!");
      } else if (initialStudio?._id) {
        const res = await apiFetch<{ message: string }>(
          `/api/studios/${initialStudio._id}`,
          {
            method: "PATCH",
            body: JSON.stringify(payload),
          }
        );
        toast.success(res.message || "Studio updated successfully!");
      }

      router.push("/my-listings");
      router.refresh();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to save studio listing."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const allAmenityChoices = Array.from(
    new Set([...AMENITY_OPTIONS, ...amenities])
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="studio-title">Studio Title *</Label>
          <Input
            id="studio-title"
            placeholder="e.g. Daylight Cyclorama Studio & Grip Loft"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="studio-category">Category *</Label>
          <select
            id="studio-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring"
          >
            {STUDIO_CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="studio-location">Location / Address *</Label>
          <Input
            id="studio-location"
            placeholder="e.g. Arts District, Los Angeles, CA"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="studio-rate">Hourly Rate ($) *</Label>
          <Input
            id="studio-rate"
            type="number"
            min="1"
            step="1"
            placeholder="120"
            value={hourlyRate}
            onChange={(e) => setHourlyRate(e.target.value)}
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="studio-deposit">Security Deposit ($)</Label>
          <Input
            id="studio-deposit"
            type="number"
            min="0"
            step="1"
            placeholder="200"
            value={securityDeposit}
            onChange={(e) => setSecurityDeposit(e.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="studio-capacity">Max Crew Capacity *</Label>
          <Input
            id="studio-capacity"
            type="number"
            min="1"
            step="1"
            placeholder="15"
            value={maxCapacity}
            onChange={(e) => setMaxCapacity(e.target.value)}
            required
          />
        </div>

        {/* Read-only Host Info */}
        <div className="grid grid-cols-2 gap-3 sm:col-span-2 rounded-xl border border-border bg-muted/35 p-4">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground">
              Host Name (Read-only)
            </Label>
            <Input value={userName} readOnly className="bg-muted/60" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground">
              Host Email (Read-only)
            </Label>
            <Input value={userEmail} readOnly className="bg-muted/60" />
          </div>
        </div>
      </div>

      {/* Image Uploader */}
      <ImageUploader
        imageUrl={imageUrl}
        onImageUrlChange={setImageUrl}
        gallery={gallery}
        onGalleryChange={setGallery}
      />

      {/* Amenities Checkboxes / Tags */}
      <div className="space-y-3">
        <Label>Amenities &amp; Included Equipment</Label>
        <div className="flex flex-wrap gap-2">
          {allAmenityChoices.map((item) => {
            const selected = amenities.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleAmenity(item)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  selected
                    ? "border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                    : "border-border bg-background text-muted-foreground hover:bg-muted"
                }`}
              >
                {selected && <Check className="size-3" />}
                {item}
              </button>
            );
          })}
        </div>

        <div className="flex max-w-sm gap-2 pt-1">
          <Input
            placeholder="Add custom amenity..."
            value={customAmenity}
            onChange={(e) => setCustomAmenity(e.target.value)}
            className="h-9"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleAddCustomAmenity}
            className="h-9 gap-1"
          >
            <Plus className="size-3.5" />
            Add
          </Button>
        </div>
      </div>

      {/* Detailed Overview */}
      <div className="space-y-1.5">
        <Label htmlFor="studio-overview">Detailed Studio Overview *</Label>
        <Textarea
          id="studio-overview"
          rows={5}
          placeholder="Describe ceiling height, acoustics, natural light window orientation, included grip/audio gear, and load-in rules..."
          value={overview}
          onChange={(e) => setOverview(e.target.value)}
          required
        />
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-border pt-5">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={submitting}
          className="bg-amber-500 px-6 font-semibold text-zinc-950 hover:bg-amber-400"
        >
          {submitting ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              {mode === "create" ? "Publishing Studio..." : "Updating Studio..."}
            </>
          ) : mode === "create" ? (
            "Publish Studio Listing"
          ) : (
            "Save Studio Changes"
          )}
        </Button>
      </div>
    </form>
  );
}
