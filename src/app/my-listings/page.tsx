"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Building2,
  Edit3,
  Eye,
  Loader2,
  MapPin,
  PlusCircle,
  Trash2,
} from "lucide-react";
import toast from "react-hot-toast";
import { apiFetch } from "@/lib/api";
import { StudioImage } from "@/components/StudioImage";
import type { Studio } from "@/types/studio";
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

function MyListingsContent() {
  const [studios, setStudios] = useState<Studio[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<Studio | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    apiFetch<{ studios: Studio[] }>("/api/my-listings")
      .then((res) => {
        if (active) setStudios(res.studios || []);
      })
      .catch((err) => {
        if (active) {
          toast.error(
            err instanceof Error ? err.message : "Failed to load your listings."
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

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await apiFetch(`/api/studios/${deleteTarget._id}`, {
        method: "DELETE",
      });
      setStudios((prev) => prev.filter((s) => s._id !== deleteTarget._id));
      toast.success(`Deleted "${deleteTarget.title}" successfully.`);
      setDeleteTarget(null);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to delete studio."
      );
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <BrandedSpinner label="Fetching your studio listings..." />;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-500">
            <Building2 className="size-3.5" />
            Host Portfolio
          </span>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            My Studio Listings
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage rates, availability specs, and photos for spaces you own.
          </p>
        </div>

        <Button
          className="bg-amber-500 font-semibold text-zinc-950 hover:bg-amber-400"
          render={<Link href="/add-studio" />}
        >
          <PlusCircle className="size-4" />
          Add New Studio
        </Button>
      </div>

      {studios.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
          <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-500">
            <Building2 className="size-7" />
          </div>
          <h2 className="text-xl font-semibold">You haven&apos;t listed a studio yet</h2>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Share your photography loft, podcast suite, or workshop with local
            creators and start earning hourly.
          </p>
          <Button
            className="mt-6 bg-amber-500 font-semibold text-zinc-950 hover:bg-amber-400"
            render={<Link href="/add-studio" />}
          >
            <PlusCircle className="size-4" />
            List Your First Studio
          </Button>
        </div>
      ) : (
        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-3.5">Studio</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Location</th>
                  <th className="px-5 py-3.5">Hourly Rate</th>
                  <th className="px-5 py-3.5">Capacity</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {studios.map((studio) => (
                  <tr
                    key={studio._id}
                    className="transition-colors hover:bg-muted/25"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <StudioImage
                          src={studio.imageUrl}
                          alt={studio.title}
                          className="size-12 rounded-lg object-cover border border-border shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-foreground truncate max-w-[220px]">
                            {studio.title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Deposit: ${studio.securityDeposit || 0}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <Badge variant="secondary">{studio.category}</Badge>
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="size-3.5 text-amber-500" />
                        {studio.location}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-semibold">
                      ${studio.hourlyRate}/hr
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">
                      {studio.maxCapacity} guests
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          render={<Link href={`/studios/${studio._id}`} />}
                        >
                          <Eye className="size-4" />
                          View
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          render={<Link href={`/studios/edit/${studio._id}`} />}
                        >
                          <Edit3 className="size-3.5" />
                          Update
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => setDeleteTarget(studio)}
                        >
                          <Trash2 className="size-3.5" />
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <Dialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Delete Studio Listing?</DialogTitle>
            <DialogDescription>
              Are you sure you want to permanently remove{" "}
              <span className="font-semibold text-foreground">
                {deleteTarget?.title}
              </span>
              ? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              disabled={deleting}
            >
              Keep Studio
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirmDelete}
              disabled={deleting}
            >
              {deleting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Confirm Delete"
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function MyListingsPage() {
  return (
    <PrivateRoute>
      <MyListingsContent />
    </PrivateRoute>
  );
}
