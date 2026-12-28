"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import {
  Building2,
  CalendarCheck,
  CheckCircle2,
  DollarSign,
  Heart,
  LayoutDashboard,
  PlusCircle,
  XCircle,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";
import { StudioImage } from "@/components/StudioImage";
import { useSession } from "@/lib/auth-client";
import type { Booking, BookingStatus, DashboardStats, Studio } from "@/types/studio";
import { PrivateRoute } from "@/components/PrivateRoute";
import { BrandedSpinner } from "@/components/StudioSkeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function DashboardContent() {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats>({
    totalListings: 0,
    myBookingsCount: 0,
    incomingBookingsCount: 0,
    wishlistCount: 0,
    hostRevenue: 0,
  });
  const [hostBookings, setHostBookings] = useState<Booking[]>([]);
  const [myBookings, setMyBookings] = useState<Booking[]>([]);
  const [myListings, setMyListings] = useState<Studio[]>([]);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchDashboardData = async () => {
    return apiFetch<{
      stats: DashboardStats;
      myListings: Studio[];
      myBookings: Booking[];
      hostBookings: Booking[];
    }>("/api/dashboard/stats");
  };

  useEffect(() => {
    let active = true;
    fetchDashboardData()
      .then((res) => {
        if (!active) return;
        setStats(res.stats);
        setMyListings(res.myListings || []);
        setMyBookings(res.myBookings || []);
        setHostBookings(res.hostBookings || []);
      })
      .catch((err) => {
        if (active) {
          toast.error(
            err instanceof Error ? err.message : "Failed to load dashboard."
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

  const chartData = useMemo(() => {
    const all = [...myBookings, ...hostBookings];
    const counts: Record<BookingStatus, number> = {
      Pending: 0,
      Confirmed: 0,
      Completed: 0,
      Cancelled: 0,
    };
    all.forEach((b) => {
      if (counts[b.status] !== undefined) counts[b.status] += 1;
    });
    return [
      { status: "Pending", count: counts.Pending },
      { status: "Confirmed", count: counts.Confirmed },
      { status: "Completed", count: counts.Completed },
      { status: "Cancelled", count: counts.Cancelled },
    ];
  }, [myBookings, hostBookings]);

  const handleHostBookingStatus = async (
    bookingId: string,
    status: BookingStatus
  ) => {
    setUpdatingId(bookingId);
    try {
      const res = await apiFetch<{ booking: Booking; message: string }>(
        `/api/bookings/${bookingId}`,
        {
          method: "PATCH",
          body: JSON.stringify({ status }),
        }
      );
      setHostBookings((prev) =>
        prev.map((b) => (b._id === bookingId ? res.booking : b))
      );
      toast.success(res.message);
      fetchDashboardData()
        .then((fresh) => {
          setStats(fresh.stats);
          setMyListings(fresh.myListings || []);
          setMyBookings(fresh.myBookings || []);
          setHostBookings(fresh.hostBookings || []);
        })
        .catch(() => {});
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not update booking status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return <BrandedSpinner label="Preparing your creator dashboard..." />;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-500">
            <LayoutDashboard className="size-3.5" />
            Creator &amp; Host Hub
          </span>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            Welcome back, {session?.user?.name || "Creator"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Monitor studio performance, confirm incoming shoot requests, and
            manage your reservations.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" render={<Link href="/my-bookings" />}>
            My Bookings
          </Button>
          <Button
            className="bg-amber-500 font-semibold text-zinc-950 hover:bg-amber-400"
            render={<Link href="/add-studio" />}
          >
            <PlusCircle className="size-4" />
            Add Studio
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium">Listed Studios</span>
            <Building2 className="size-4 text-amber-500" />
          </div>
          <p className="mt-2 text-3xl font-bold">{stats.totalListings}</p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium">My Reservations</span>
            <CalendarCheck className="size-4 text-amber-500" />
          </div>
          <p className="mt-2 text-3xl font-bold">{stats.myBookingsCount}</p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium">Incoming Requests</span>
            <CheckCircle2 className="size-4 text-amber-500" />
          </div>
          <p className="mt-2 text-3xl font-bold">{stats.incomingBookingsCount}</p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium">Saved Studios</span>
            <Heart className="size-4 text-rose-500" />
          </div>
          <p className="mt-2 text-3xl font-bold">{stats.wishlistCount}</p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium">Host Revenue</span>
            <DollarSign className="size-4 text-emerald-500" />
          </div>
          <p className="mt-2 text-3xl font-bold">
            ${stats.hostRevenue.toFixed(0)}
          </p>
        </div>
      </div>

      {/* Chart + Quick Summary */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-7">
          <h2 className="text-lg font-semibold">Booking Status Breakdown</h2>
          <p className="text-xs text-muted-foreground mb-4">
            Combined activity across your bookings and hosted studio requests
          </p>
          <div className="h-64 w-full">
            <ResponsiveContainer
              width="100%"
              height="100%"
              initialDimension={{ width: 1, height: 1 }}
            >
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="status" fontSize={12} />
                <YAxis allowDecimals={false} fontSize={12} />
                <Tooltip />
                <Bar dataKey="count" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Your Recent Studios</h2>
            <Link
              href="/my-listings"
              className="text-xs font-semibold text-amber-500 hover:underline"
            >
              Manage all
            </Link>
          </div>
          {myListings.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              You have not published any studios yet.
            </p>
          ) : (
            <div className="space-y-3">
              {myListings.slice(0, 4).map((studio) => (
                <Link
                  key={studio._id}
                  href={`/studios/${studio._id}`}
                  className="flex items-center gap-3 rounded-xl border border-border p-3 transition-colors hover:bg-muted/40"
                >
                  <StudioImage
                    src={studio.imageUrl}
                    alt={studio.title}
                    className="size-12 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">
                      {studio.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {studio.category} • ${studio.hourlyRate}/hr
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Incoming Host Bookings Management */}
      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="mb-4">
          <h2 className="text-lg font-semibold">
            Incoming Host Booking Requests
          </h2>
          <p className="text-xs text-muted-foreground">
            Confirm pending requests to lock schedule slots (double-booking check
            enforced automatically) or mark shoots completed.
          </p>
        </div>

        {hostBookings.length === 0 ? (
          <p className="py-6 text-sm text-muted-foreground">
            No incoming booking requests for your listed studios yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="py-3 pr-4">Studio</th>
                  <th className="py-3 pr-4">Creator</th>
                  <th className="py-3 pr-4">Date &amp; Slot</th>
                  <th className="py-3 pr-4">Total</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {hostBookings.map((b) => (
                  <tr key={b._id}>
                    <td className="py-3.5 pr-4 font-medium">{b.studioTitle}</td>
                    <td className="py-3.5 pr-4">
                      <p className="font-medium">{b.userName}</p>
                      <p className="text-xs text-muted-foreground">
                        {b.userEmail}
                      </p>
                    </td>
                    <td className="py-3.5 pr-4 text-xs">
                      <p className="font-medium">{b.date}</p>
                      <p className="text-muted-foreground">
                        {b.startTime} – {b.endTime} ({b.hours}h)
                      </p>
                    </td>
                    <td className="py-3.5 pr-4 font-semibold">
                      ${Number(b.totalAmount).toFixed(2)}
                    </td>
                    <td className="py-3.5 pr-4">
                      <Badge variant="secondary">{b.status}</Badge>
                    </td>
                    <td className="py-3.5 text-right">
                      <div className="flex justify-end gap-2">
                        {b.status === "Pending" && (
                          <>
                            <Button
                              size="xs"
                              disabled={updatingId === b._id}
                              onClick={() =>
                                handleHostBookingStatus(b._id, "Confirmed")
                              }
                              className="bg-emerald-600 text-white hover:bg-emerald-500"
                            >
                              <CheckCircle2 className="size-3" />
                              Confirm
                            </Button>
                            <Button
                              size="xs"
                              variant="destructive"
                              disabled={updatingId === b._id}
                              onClick={() =>
                                handleHostBookingStatus(b._id, "Cancelled")
                              }
                            >
                              <XCircle className="size-3" />
                              Decline
                            </Button>
                          </>
                        )}
                        {b.status === "Confirmed" && (
                          <Button
                            size="xs"
                            variant="outline"
                            disabled={updatingId === b._id}
                            onClick={() =>
                              handleHostBookingStatus(b._id, "Completed")
                            }
                          >
                            Mark Completed
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <PrivateRoute>
      <DashboardContent />
    </PrivateRoute>
  );
}
