import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  baseURL: (
    process.env.NEXT_PUBLIC_BETTER_AUTH_URL ||
    (typeof window !== "undefined" ? window.location.origin : "http://localhost:3000")
  ).replace(/\/+$/, ""),
  plugins: [jwtClient()],
});

export const { signIn, signUp, signOut, updateUser, useSession } = authClient;

// Clear the cached session right after sign-out so mounted pages don't fire
// auth-protected requests (and /api/auth/token 401s) while the refetch is pending.
export function clearLocalSession() {
  const session = (
    authClient as unknown as {
      $store?: {
        atoms?: {
          session?: {
            get: () => Record<string, unknown>;
            set: (value: Record<string, unknown>) => void;
          };
        };
      };
    }
  ).$store?.atoms?.session;
  if (!session) return;
  session.set({
    ...session.get(),
    data: null,
    error: null,
    isPending: false,
    isRefetching: false,
  });
}
