"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Sun,
  Moon,
  LayoutDashboard,
  PlusCircle,
  Building2,
  CalendarCheck,
  Heart,
  LogOut,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import toast from "react-hot-toast";
import { useSession, signOut } from "@/lib/auth-client";
import { useTheme } from "@/components/ThemeProvider";
import { StudioSpaceLogo } from "@/components/StudioSpaceLogo";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/studios", label: "Explore Studios" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const user = session?.user;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleOpenMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setMenuOpen(true);
  };

  const handleCloseMenuDelayed = () => {
    closeTimerRef.current = setTimeout(() => setMenuOpen(false), 160);
  };

  const handleLogout = async () => {
    setMenuOpen(false);
    setMobileOpen(false);
    try {
      await signOut();
      toast.success("Signed out of StudioSpace.");
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Failed to sign out. Please try again.");
    }
  };

  const initials = (user?.name || user?.email || "C")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="group inline-flex items-center">
          <StudioSpaceLogo size="md" showTagline />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-1.5 md:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  active
                    ? "bg-amber-500/12 font-semibold text-amber-600 dark:bg-amber-500/15 dark:text-amber-400"
                    : "text-muted-foreground hover:bg-amber-500/10 hover:text-amber-600 dark:hover:bg-amber-500/15 dark:hover:text-amber-400"
                }`}
              >
                <span>{link.label}</span>
                <span
                  className={`absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 transition-transform duration-200 origin-center ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle (Challenge 3) */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="flex size-9 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:border-amber-500/50 hover:bg-amber-500/10"
          >
            <Sun className="hidden size-4 text-amber-400 dark:block" />
            <Moon className="block size-4 text-zinc-700 dark:hidden" />
          </button>

          {/* Auth Controls */}
          {isPending ? (
            <div className="h-9 w-24 animate-pulse rounded-lg bg-muted" />
          ) : user ? (
            <div
              className="relative hidden md:block"
              onMouseEnter={handleOpenMenu}
              onMouseLeave={handleCloseMenuDelayed}
            >
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-3 text-sm font-medium shadow-xs transition-colors hover:bg-muted"
              >
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name || "User"}
                    className="size-7 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex size-7 items-center justify-center rounded-full bg-amber-500/20 text-xs font-semibold text-amber-600 dark:text-amber-400">
                    {initials}
                  </span>
                )}
                <span className="max-w-[120px] truncate">{user.name || "Creator"}</span>
                <ChevronDown className="size-3.5 text-muted-foreground" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-lg">
                  <div className="border-b border-border px-3 py-2.5">
                    <p className="truncate text-sm font-semibold">
                      {user.name || "Studio Creator"}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                  <div className="mt-1 space-y-0.5">
                    <Link
                      href="/dashboard"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted"
                    >
                      <LayoutDashboard className="size-4 text-amber-500" />
                      Dashboard
                    </Link>
                    <Link
                      href="/add-studio"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted"
                    >
                      <PlusCircle className="size-4 text-amber-500" />
                      Add New Studio
                    </Link>
                    <Link
                      href="/my-listings"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted"
                    >
                      <Building2 className="size-4 text-amber-500" />
                      My Studio Listings
                    </Link>
                    <Link
                      href="/my-bookings"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted"
                    >
                      <CalendarCheck className="size-4 text-amber-500" />
                      My Bookings
                    </Link>
                    <Link
                      href="/wishlist"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted"
                    >
                      <Heart className="size-4 text-amber-500" />
                      Saved Studios
                    </Link>
                  </div>
                  <div className="mt-1 border-t border-border pt-1">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
                    >
                      <LogOut className="size-4" />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Button
                variant="ghost"
                size="sm"
                render={<Link href="/login" />}
              >
                Login
              </Button>
              <Button
                size="sm"
                className="bg-amber-500 text-zinc-950 hover:bg-amber-400 font-semibold"
                render={<Link href="/register" />}
              >
                Register
              </Button>
            </div>
          )}

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle navigation menu"
            className="flex size-9 items-center justify-center rounded-lg border border-border md:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "bg-amber-500/12 font-semibold text-amber-600 dark:bg-amber-500/15 dark:text-amber-400"
                    : "text-muted-foreground hover:bg-amber-500/10 hover:text-amber-600 dark:hover:bg-amber-500/15 dark:hover:text-amber-400"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-4 border-t border-border pt-4">
            {user ? (
              <div className="space-y-1">
                <div className="mb-2 flex items-center gap-2.5 px-3">
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={user.name || "User"}
                      className="size-8 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex size-8 items-center justify-center rounded-full bg-amber-500/20 text-xs font-semibold text-amber-600">
                      {initials}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{user.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </div>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-muted"
                >
                  <LayoutDashboard className="size-4 text-amber-500" />
                  Dashboard
                </Link>
                <Link
                  href="/add-studio"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-muted"
                >
                  <PlusCircle className="size-4 text-amber-500" />
                  Add New Studio
                </Link>
                <Link
                  href="/my-listings"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-muted"
                >
                  <Building2 className="size-4 text-amber-500" />
                  My Studio Listings
                </Link>
                <Link
                  href="/my-bookings"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-muted"
                >
                  <CalendarCheck className="size-4 text-amber-500" />
                  My Bookings
                </Link>
                <Link
                  href="/wishlist"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-muted"
                >
                  <Heart className="size-4 text-amber-500" />
                  Saved Studios
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-destructive hover:bg-destructive/10"
                >
                  <LogOut className="size-4" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setMobileOpen(false)}
                  render={<Link href="/login" />}
                >
                  Login
                </Button>
                <Button
                  className="flex-1 bg-amber-500 text-zinc-950 hover:bg-amber-400"
                  onClick={() => setMobileOpen(false)}
                  render={<Link href="/register" />}
                >
                  Register
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
