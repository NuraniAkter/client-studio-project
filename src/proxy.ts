import { NextResponse, type NextRequest } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function proxy(request: NextRequest) {
  try {
    // Get the current user session
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    // Check if the user is authenticated
    if (!session?.user) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  } catch (err) {
    // If the session lookup fails (e.g. transient database issue), let the
    // page load and let the client-side guard handle auth instead of crashing.
    console.error("Session check failed in proxy:", err);
  }

  // Allow authenticated users to continue
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/protected",
    "/protected/:path*",
    "/dashboard/:path*",
    "/add-studio",
    "/my-listings",
    "/my-bookings",
    "/wishlist",
    "/studios/edit/:path*",
  ],
};
