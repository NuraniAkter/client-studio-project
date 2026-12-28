"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import {
  ArrowLeft,
  BadgeCheck,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  Heart,
  Loader2,
  MapPin,
  Shield,
  Star,
  Users,
  AlertTriangle,
} from "lucide-react";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";
import { StudioImage } from "@/components/StudioImage";
import { useSession } from "@/lib/auth-client";
import type { Studio } from "@/types/studio";
import { BrandedSpinner } from "@/components/StudioSkeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface ConfirmedSlot {
  _id: string;
  date: string;
  startTime: string;
  endTime: string;
}

export function StudioDetailsClient({ id }: { id: string }) {
  const router = useRouter();
  const { data: session } = useSession();

  const [studio, setStudio] = useState<Studio | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFoundError, setNotFoundError] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Booking Modal state
  const [bookingOpen, setBookingOpen] = useState(false);
  const [date, setDate] = useState("");
  const [minDate, setMinDate] = useState("");
  const [startTime, setStartTime] = useState("10:00");
  const [endTime, setEndTime] = useState("14:00");
  const [notes, setNotes] = useState("");
  const [confirmedSlots, setConfirmedSlots] = useState<ConfirmedSlot[]>([]);
  const [bookingError, setBookingError] = useState("");
  const [submittingBooking, setSubmittingBooking] = useState(false);

  useEffect(() => {
    const now = Date.now();
    const todayStr = new Date(now).toISOString().split("T")[0];
    const tomorrowStr = new Date(now + 86400000).toISOString().split("T")[0];
    const idTimer = setTimeout(() => {
      setMinDate(todayStr);
      setDate((prev) => prev || tomorrowStr);
    }, 0);
    return () => clearTimeout(idTimer);
  }, []);

  // Review state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    let active = true;
    apiFetch<{ studio: Studio }>(`/api/studios/${id}`, { auth: false })
      .then((res) => {
        if (active) setStudio(res.studio);
      })
      .catch((err) => {
        if (active) {
          if (err?.status === 404) setNotFoundError(true);
          else toast.error("Failed to load studio details.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    if (!session?.user) return;
    let active = true;
    apiFetch<{ studioIds: string[] }>("/api/wishlist")
      .then((res) => {
        if (active) setIsSaved((res.studioIds || []).includes(id));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [session?.user, id]);

  const effectiveIsSaved = session?.user ? isSaved : false;

  // Fetch existing confirmed bookings for chosen date
  useEffect(() => {
    if (!bookingOpen || !id || !date) return;
    apiFetch<{ bookedSlots: ConfirmedSlot[] }>(
      `/api/bookings/availability/${id}?date=${encodeURIComponent(date)}`,
      { auth: false }
    )
      .then((res) => setConfirmedSlots(res.bookedSlots || []))
      .catch(() => setConfirmedSlots([]));
  }, [bookingOpen, id, date]);

  const calculatedHours = useMemo(() => {
    const [sh, sm] = startTime.split(":").map(Number);
    const [eh, em] = endTime.split(":").map(Number);
    if (Number.isNaN(sh) || Number.isNaN(eh)) return 0;
    const diff = (eh * 60 + em - (sh * 60 + sm)) / 60;
    return diff > 0 ? Number(diff.toFixed(2)) : 0;
  }, [startTime, endTime]);

  const handleOpenBooking = () => {
    if (!session?.user) {
      toast.error("Please login to book this studio.");
      router.push(`/login?callbackUrl=${encodeURIComponent(`/studios/${id}`)}`);
      return;
    }
    setBookingError("");
    setBookingOpen(true);
  };

  const handleToggleWishlist = async () => {
    if (!session?.user) {
      toast.error("Please login to save studios.");
      return;
    }
    try {
      const res = await apiFetch<{ saved: boolean; message: string }>(
        "/api/wishlist/toggle",
        {
          method: "POST",
          body: JSON.stringify({ studioId: id }),
        }
      );
      setIsSaved(res.saved);
      toast.success(res.message);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to update wishlist."
      );
    }
  };

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError("");

    if (calculatedHours <= 0) {
      const msg = "End time must be after start time.";
      setBookingError(msg);
      toast.error(msg);
      return;
    }

    setSubmittingBooking(true);
    try {
      const res = await apiFetch<{ message: string }>("/api/bookings", {
        method: "POST",
        body: JSON.stringify({
          studioId: id,
          date,
          startTime,
          endTime,
          notes,
        }),
      });
      toast.success(res.message || "Booking submitted!");
      setBookingOpen(false);
      router.push("/my-bookings");
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Could not complete booking.";
      setBookingError(msg);
      toast.error(msg);
    } finally {
      setSubmittingBooking(false);
    }
  };

  const handlePostReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.user) {
      toast.error("Please login to leave a review.");
      return;
    }
    if (!reviewComment.trim()) {
      toast.error("Please write a brief review comment.");
      return;
    }
    setSubmittingReview(true);
    try {
      const res = await apiFetch<{ studio: Studio; message: string }>(
        `/api/studios/${id}/reviews`,
        {
          method: "POST",
          body: JSON.stringify({
            rating: reviewRating,
            comment: reviewComment.trim(),
          }),
        }
      );
      setStudio(res.studio);
      setReviewComment("");
      toast.success(res.message);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to submit review."
      );
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return <BrandedSpinner label="Loading studio specifications..." />;
  }

  if (notFoundError || !studio) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Studio Not Found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This studio listing may have been removed or the URL is incorrect.
        </p>
        <Button
          className="mt-6 bg-amber-500 text-zinc-950 hover:bg-amber-400"
          render={<Link href="/studios" />}
        >
          Back to Explore Studios
        </Button>
      </div>
    );
  }

  const galleryImages =
    studio.gallery && studio.gallery.length > 0
      ? studio.gallery
      : [studio.imageUrl];
  const rentalSubtotal = calculatedHours * studio.hourlyRate;
  const grandTotal = rentalSubtotal + (studio.securityDeposit || 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/studios"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to Explore Studios
        </Link>

        <Button
          variant="outline"
          size="sm"
          onClick={handleToggleWishlist}
          className="gap-2"
        >
          <Heart
            className={`size-4 ${
              effectiveIsSaved ? "fill-rose-500 text-rose-500" : ""
            }`}
          />
          {effectiveIsSaved ? "Saved in Wishlist" : "Save Studio"}
        </Button>
      </div>

      {/* Gallery Carousel */}
      <div className="overflow-hidden rounded-3xl border border-border bg-zinc-950 shadow-md">
        <Swiper
          modules={[Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          loop={galleryImages.length > 1}
          className="h-[300px] sm:h-[420px] lg:h-[480px] w-full [&_.swiper-button-next]:text-white [&_.swiper-button-prev]:text-white [&_.swiper-pagination-bullet-active]:bg-amber-400"
        >
          {galleryImages.map((imgUrl, idx) => (
            <SwiperSlide key={`${imgUrl}-${idx}`}>
              <StudioImage
                src={imgUrl}
                alt={`${studio.title} view ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Main Details Grid */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left Specs */}
        <div className="space-y-8 lg:col-span-8">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                {studio.category}
              </Badge>
              <span className="inline-flex items-center gap-1 text-sm font-semibold">
                <Star className="size-4 fill-amber-400 text-amber-400" />
                {Number(studio.rating || 5).toFixed(1)}
                <span className="font-normal text-muted-foreground">
                  ({studio.reviewCount || 0} reviews)
                </span>
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              {studio.title}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4 text-amber-500" />
                {studio.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="size-4 text-amber-500" />
                Up to {studio.maxCapacity} crew / guests
              </span>
            </div>
          </div>

          {/* Overview */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold">Workspace Overview</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground sm:text-base">
              {studio.overview}
            </p>
          </div>

          {/* Amenities */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold">Included Gear &amp; Amenities</h2>
            {studio.amenities && studio.amenities.length > 0 ? (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {studio.amenities.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-border/70 bg-muted/35 px-3.5 py-2.5 text-sm"
                  >
                    <CheckCircle2 className="size-4 shrink-0 text-amber-500" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">
                Standard studio utilities included.
              </p>
            )}
          </div>

          {/* Host Details */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-4">
              {studio.ownerImage ? (
                <img
                  src={studio.ownerImage}
                  alt={studio.ownerName}
                  className="size-14 rounded-full object-cover border border-border"
                />
              ) : (
                <div className="flex size-14 items-center justify-center rounded-full bg-amber-500/20 text-lg font-bold text-amber-600">
                  {(studio.ownerName || "H")[0].toUpperCase()}
                </div>
              )}
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-semibold">Hosted by {studio.ownerName}</h3>
                  <BadgeCheck className="size-4 text-amber-500" />
                </div>
                <p className="text-xs text-muted-foreground">
                  {studio.ownerEmail}
                </p>
                <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">
                  Verified StudioSpace Host • Fast response
                </p>
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="rounded-2xl border border-border bg-card p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                Creator Reviews ({studio.reviews?.length || 0})
              </h2>
            </div>

            {session?.user && (
              <form
                onSubmit={handlePostReview}
                className="space-y-3 rounded-xl border border-border bg-muted/30 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Label className="text-sm font-medium">
                    Leave a Production Review
                  </Label>
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="h-8 rounded-md border border-input bg-background px-2.5 text-xs"
                  >
                    <option value={5}>5 Stars — Outstanding</option>
                    <option value={4}>4 Stars — Great</option>
                    <option value={3}>3 Stars — Good</option>
                    <option value={2}>2 Stars — Fair</option>
                    <option value={1}>1 Star — Poor</option>
                  </select>
                </div>
                <Textarea
                  placeholder="Share acoustics, lighting, load-in experience..."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  rows={2}
                />
                <Button
                  type="submit"
                  size="sm"
                  disabled={submittingReview}
                  className="bg-amber-500 text-zinc-950 hover:bg-amber-400"
                >
                  {submittingReview ? "Posting..." : "Submit Review"}
                </Button>
              </form>
            )}

            {studio.reviews && studio.reviews.length > 0 ? (
              <div className="space-y-4">
                {studio.reviews.map((rev, idx) => (
                  <div
                    key={idx}
                    className="border-b border-border pb-4 last:border-0 last:pb-0"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm">{rev.author}</span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-500">
                        <Star className="size-3.5 fill-amber-400 text-amber-400" />
                        {rev.rating}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      {rev.comment}
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground/70">
                      {new Date(rev.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No reviews yet. Be the first creator to review this space!
              </p>
            )}
          </div>
        </div>

        {/* Right Sticky Booking Card */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 rounded-2xl border border-border bg-card p-6 shadow-md">
            <div className="flex items-baseline justify-between border-b border-border pb-4">
              <div>
                <span className="text-3xl font-bold">${studio.hourlyRate}</span>
                <span className="text-sm text-muted-foreground"> / hour</span>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-medium">
                <Star className="size-4 fill-amber-400 text-amber-400" />
                {Number(studio.rating || 5).toFixed(1)}
              </span>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-muted-foreground">
                  <Shield className="size-4 text-amber-500" />
                  Security Deposit
                </span>
                <span className="font-semibold">
                  ${studio.securityDeposit || 0}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-muted-foreground">
                  <Users className="size-4 text-amber-500" />
                  Max Crew Capacity
                </span>
                <span className="font-semibold">{studio.maxCapacity} people</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-muted-foreground">
                  <DollarSign className="size-4 text-amber-500" />
                  Platform Fee
                </span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  $0 (Direct)
                </span>
              </div>
            </div>

            <Button
              size="lg"
              onClick={handleOpenBooking}
              className="mt-6 h-11 w-full bg-amber-500 font-semibold text-zinc-950 hover:bg-amber-400"
            >
              <Calendar className="size-4" />
              Book Workspace Now
            </Button>

            <p className="mt-3 text-center text-xs text-muted-foreground">
              Real-time overlap check prevents double-bookings against confirmed
              shoot slots.
            </p>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] gap-3 overflow-y-auto p-4 sm:max-w-md">
          <DialogHeader className="gap-1 pr-6">
            <DialogTitle className="text-sm leading-snug">
              Reserve {studio.title}
            </DialogTitle>
            <DialogDescription className="text-xs leading-relaxed">
              Pick your date and hours. Overlapping Confirmed bookings are
              blocked automatically.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmitBooking} className="space-y-3">
            {bookingError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-2.5 text-xs text-destructive"
              >
                <AlertTriangle className="mt-0.5 size-4 shrink-0" />
                <span>{bookingError}</span>
              </div>
            )}

            <div className="grid gap-2.5 sm:grid-cols-2">
              <div className="space-y-1">
                <Label htmlFor="book-date" className="text-xs">
                  Shoot Date
                </Label>
                <Input
                  id="book-date"
                  type="date"
                  className="h-8 text-xs"
                  min={minDate || undefined}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="book-notes" className="text-xs">
                  Production Notes (Optional)
                </Label>
                <Input
                  id="book-notes"
                  className="h-8 text-xs"
                  placeholder="Crew size, lighting, load-in..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>

            {/* Real-time Confirmed Slots on selected date */}
            <div className="rounded-lg border border-border bg-muted/40 px-2.5 py-2 text-xs">
              <p className="font-semibold text-foreground flex items-center gap-1.5">
                <Clock className="size-3.5 text-amber-500" />
                Confirmed Reservations on {date}:
              </p>
              {confirmedSlots.length === 0 ? (
                <p className="mt-0.5 text-emerald-600 dark:text-emerald-400">
                  Wide open — no confirmed slots yet for this date.
                </p>
              ) : (
                <div className="mt-1 flex flex-wrap gap-1">
                  {confirmedSlots.map((slot) => (
                    <Badge key={slot._id} variant="secondary">
                      {slot.startTime} – {slot.endTime} (Booked)
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <Label htmlFor="book-start" className="text-xs">
                  Start Time
                </Label>
                <Input
                  id="book-start"
                  type="time"
                  className="h-8 text-xs"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="book-end" className="text-xs">
                  End Time
                </Label>
                <Input
                  id="book-end"
                  type="time"
                  className="h-8 text-xs"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-1 rounded-lg border border-border bg-muted/35 px-2.5 py-2 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {calculatedHours} hrs × ${studio.hourlyRate}/hr
                </span>
                <span>${rentalSubtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Security Deposit</span>
                <span>${Number(studio.securityDeposit || 0).toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-1 font-bold">
                <span>Estimated Total</span>
                <span className="text-amber-600 dark:text-amber-400">
                  ${grandTotal.toFixed(2)}
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setBookingOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                size="sm"
                disabled={submittingBooking || calculatedHours <= 0}
                className="bg-amber-500 font-semibold text-zinc-950 hover:bg-amber-400"
              >
                {submittingBooking ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Confirm Booking Request"
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
