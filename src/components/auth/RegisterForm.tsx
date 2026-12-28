"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Loader2,
  Lock,
  Mail,
  User,
  XCircle,
} from "lucide-react";
import toast from "react-hot-toast";
import { signIn, signUp } from "@/lib/auth-client";
import { StudioSpaceMark } from "@/components/StudioSpaceLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function isHttpUrl(url: string) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function canLoadImage(url: string) {
  return new Promise<boolean>((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export function RegisterForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasMinLen = password.length >= 6;
  const isPasswordValid = hasUpper && hasLower && hasMinLen;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim()) {
      const msg = "Name and email are required.";
      setError(msg);
      toast.error(msg);
      return;
    }

    if (!isPasswordValid) {
      const msg =
        "Password must be at least 6 characters and include both uppercase and lowercase letters.";
      setError(msg);
      toast.error(msg);
      return;
    }

    const photo = photoUrl.trim();
    if (photo && !isHttpUrl(photo)) {
      const msg =
        "Photo URL must be a direct http(s) image link, e.g. https://i.postimg.cc/.../avatar.jpg — or leave it blank.";
      setError(msg);
      toast.error(msg);
      return;
    }
    if (photo && !(await canLoadImage(photo))) {
      const msg =
        "Photo URL could not be loaded. Use a valid direct image link or leave it blank.";
      setError(msg);
      toast.error(msg);
      return;
    }

    setLoading(true);
    try {
      const result = await signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        image: photo || undefined,
      });

      if (result.error) {
        const msg =
          result.error.message || "Could not create account. Please try again.";
        setError(msg);
        toast.error(msg);
        setLoading(false);
        return;
      }

      toast.success("Account registered successfully! Please log in.");
      router.push("/login");
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Registration failed. Please try again.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setGoogleLoading(true);
    try {
      const { data, error: socialError } = await signIn.social({
        provider: "google",
        callbackURL: "/",
      });
      if (socialError) {
        const msg =
          socialError.message || "Google sign-in failed. Please try again.";
        setError(msg);
        toast.error(msg);
        setGoogleLoading(false);
        return;
      }
      // Normally the Better Auth redirect plugin navigates away; if it
      // didn't, navigate to the returned provider URL ourselves.
      const url = data?.url;
      if (url) {
        window.location.href = url;
      } else {
        setGoogleLoading(false);
      }
    } catch (err) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : "Google sign-in failed. Please try again.";
      setError(msg);
      toast.error(msg);
      setGoogleLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-12rem)] max-w-md items-center px-4 py-12">
      <div className="w-full rounded-2xl border border-border bg-card p-7 shadow-lg sm:p-8">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex justify-center">
            <StudioSpaceMark className="size-12" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">
            Create Your Account
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Join StudioSpace to list spaces and book shoots
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="reg-name">Full Name</Label>
            <div className="relative">
              <User className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="reg-name"
                type="text"
                placeholder="Alex Rivera"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-10 pl-9"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="reg-email">Email</Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="reg-email"
                type="email"
                placeholder="alex@studiospace.dev"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10 pl-9"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="reg-photo">Photo URL</Label>
            <div className="relative">
              <ImageIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="reg-photo"
                type="url"
                placeholder="https://i.postimg.cc/your-avatar.jpg"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                className="h-10 pl-9"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Optional — paste a direct image link (https://...jpg/.png/.webp)
              from PostImage, or leave it blank.
            </p>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="reg-password">Password</Label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="reg-password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-10 pr-10 pl-9"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>

            {/* Password Validation Checklist */}
            <div className="mt-2 space-y-1 rounded-lg bg-muted/60 p-3 text-xs">
              <div
                className={`flex items-center gap-1.5 ${
                  hasUpper ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"
                }`}
              >
                {hasUpper ? (
                  <CheckCircle2 className="size-3.5" />
                ) : (
                  <XCircle className="size-3.5" />
                )}
                At least one uppercase letter (A-Z)
              </div>
              <div
                className={`flex items-center gap-1.5 ${
                  hasLower ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"
                }`}
              >
                {hasLower ? (
                  <CheckCircle2 className="size-3.5" />
                ) : (
                  <XCircle className="size-3.5" />
                )}
                At least one lowercase letter (a-z)
              </div>
              <div
                className={`flex items-center gap-1.5 ${
                  hasMinLen ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"
                }`}
              >
                {hasMinLen ? (
                  <CheckCircle2 className="size-3.5" />
                ) : (
                  <XCircle className="size-3.5" />
                )}
                Minimum length of 6 characters
              </div>
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading || googleLoading}
            className="h-10 w-full bg-amber-500 font-semibold text-zinc-950 hover:bg-amber-400"
          >
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Creating account...
              </>
            ) : (
              "Register"
            )}
          </Button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs uppercase tracking-wider text-muted-foreground">
            Or continue with
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <Button
          type="button"
          variant="outline"
          disabled={loading || googleLoading}
          onClick={handleGoogleLogin}
          className="h-10 w-full gap-2.5"
        >
          {googleLoading ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <GoogleIcon className="size-4" />
          )}
          Continue with Google
        </Button>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-amber-600 hover:underline dark:text-amber-400"
          >
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
