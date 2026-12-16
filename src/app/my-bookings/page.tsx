"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  Clock,
  Download,
  Loader2,
  MapPin,
  Search,
  XCircle,
} from "lucide-react";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";
import { StudioImage } from "@/components/StudioImage";
import { generateBookingInvoicePDF } from "@/lib/invoice";
import type { Booking, BookingStatus } from "@/types/studio";
import { PrivateRoute } from "@/components/PrivateRoute";
import { BrandedSpinner } from "@/components/StudioSkeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const STATUS_STYLES: Record<BookingStatus, string> = {
  Pending:
    "bg-amber-500/15 text-amber-700 border-amber-500/30 dark:text-amber-300",
  Confirmed:
    "bg-emerald-500/15 text-emerald-700 border-emerald-500/30 dark:text-emerald-300",
  Completed:
    "bg-sky-500/15 text-sky-700 border-sky-500/30 dark:text-sky-300",
  Cancelled:
    "bg-rose-500/15 text-rose-700 border-rose-500/30 dark:text-rose-300",
};

function MyBookingsContent() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancelTarget, setCancelTarget] = useState<Booking | null>(null);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    let active = true;
    apiFetch<{ bookings: Booking[] }>("/api/bookings")
      .then((res) => {
        if (active) setBookings(res.bookings || []);
      })
      .catch((err) => {
        if (active) {
          toast.error(
            err instanceof Error ? err.message : "Failed to load your bookings."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleConfirmCancel = async () => {
    if (!cancelTarget) return;
    setCancelling(true);
    try {
      const res = await apiFetch<{ booking: Booking; message: string }>(
        `/api/bookings/${cancelTarget._id}`,
        {
          method: "PATCH",
          body: JSON.stringify({ status: "Cancelled" }),
        }
      );
      setBookings((prev) =>
        prev.map((b) => (b._id === cancelTarget._id ? res.booking : b))
      );
      toast.success("Booking cancelled.");
      setCancelTarget(null);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not cancel booking."
      );
    } finally {
      setCancelling(false);
    }
  };

  const handleDownloadInvoice = (booking: Booking) => {
    try {
      generateBookingInvoicePDF(booking);
      toast.success("Downloaded official PDF booking invoice!");
    } catch {
      toast.error("Failed to generate PDF invoice.");
    }
  };

  if (loading) {
    return <BrandedSpinner label="Loading your studio bookings..." />;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-500">
            <CalendarCheck className="size-3.5" />
            Reservation Schedule
          </span>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            My Bookings
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track shoot approvals, cancel pending slots, and download PDF
            invoices for confirmed productions.
          </p>
        </div>

        <Button
          variant="outline"
          render={<Link href="/studios" />}
        >
          <Search className="size-4" />
          Browse More Studios
        </Button>
      </div>

      {bookings.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
          <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-500">
            <CalendarCheck className="size-7" />
          </div>
          <h2 className="text-xl font-semibold">No bookings yet</h2>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Explore photography studios, film stages, and recording suites to
            reserve your first production slot.
          </p>
          <Button
            className="mt-6 bg-amber-500 font-semibold text-zinc-950 hover:bg-amber-400"
            render={<Link href="/studios" />}
          >
            Explore Studios
          </Button>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="flex flex-col justify-between gap-5 rounded-2xl border border-border bg-card p-5 shadow-xs sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                <StudioImage
                  src={booking.studioImage}
                  alt={booking.studioTitle}
                  className="size-20 rounded-xl object-cover border border-border shrink-0"
                />
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/studios/${booking.studioId}`}
                      className="text-lg font-semibold hover:text-amber-500 transition-colors"
                    >
                      {booking.studioTitle}
                    </Link>
                    <Badge className={`border ${STATUS_STYLES[booking.status]}`}>
                      {booking.status}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3.5 text-amber-500" />
                      {booking.studioLocation}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CalendarCheck className="size-3.5 text-amber-500" />
                      {booking.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5 text-amber-500" />
                      {booking.startTime} – {booking.endTime} ({booking.hours} hrs)
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Host: {booking.ownerName} • Total:{" "}
                    <span className="font-semibold text-foreground">
                      ${Number(booking.totalAmount).toFixed(2)}
                    </span>{" "}
                    (includes ${booking.securityDeposit} deposit)
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                {(booking.status === "Confirmed" ||
                  booking.status === "Completed") && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownloadInvoice(booking)}
                    className="gap-1.5"
                  >
                    <Download className="size-4 text-amber-500" />
                    PDF Invoice
                  </Button>
                )}

                {booking.status === "Pending" && (
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => setCancelTarget(booking)}
                    className="gap-1.5"
                  >
                    <XCircle className="size-4" />
                    Cancel Booking
                  </Button>
                )}

                <Button
                  variant="ghost"
                  size="sm"
                  render={<Link href={`/studios/${booking.studioId}`} />}
                >
                  View Studio
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Cancel Booking Confirmation Modal */}
      <Dialog
        open={Boolean(cancelTarget)}
        onOpenChange={(open) => !open && setCancelTarget(null)}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Cancel Pending Booking?</DialogTitle>
            <DialogDescription>
              Cancel your reservation at{" "}
              <span className="font-semibold text-foreground">
                {cancelTarget?.studioTitle}
              </span>{" "}
              on {cancelTarget?.date} ({cancelTarget?.startTime} –{" "}
              {cancelTarget?.endTime})?
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="outline"
              onClick={() => setCancelTarget(null)}
              disabled={cancelling}
            >
              Keep Request
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirmCancel}
              disabled={cancelling}
            >
              {cancelling ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Cancelling...
                </>
              ) : (
                "Confirm Cancellation"
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function MyBookingsPage() {
  return (
    <PrivateRoute>
      <MyBookingsContent />
    </PrivateRoute>
  );
}
