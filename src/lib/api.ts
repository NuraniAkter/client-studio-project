import { authClient } from "@/lib/auth-client";

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
).replace(/\/+$/, "");

export async function getJWTToken(): Promise<string | null> {
  try {
    // Skip the token call when logged out, otherwise /api/auth/token logs a 401 on every public page.
    const session = (
      authClient as unknown as {
        $store?: {
          atoms?: {
            session?: { get: () => { data?: { user?: unknown } | null } };
          };
        };
      }
    ).$store?.atoms?.session?.get();
    if (!session?.data?.user) return null;
    const { data, error } = await authClient.token();
    if (error || !data?.token) return null;
    return data.token;
  } catch {
    return null;
  }
}

type ApiFetchOptions = RequestInit & { auth?: boolean };

export async function apiFetch<T>(
  path: string,
  { auth = true, ...options }: ApiFetchOptions = {}
): Promise<T> {
  const url = path.startsWith("http") ? path : `${API_BASE_URL}${path}`;
  const token = auth ? await getJWTToken() : null;
  if (auth && !token) {
    const error = new Error(
      "Your session has expired. Please log in again."
    ) as Error & { status?: number };
    error.status = 401;
    throw error;
  }
  const headers = new Headers(options.headers);
  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(url, {
    ...options,
    credentials: "include",
    headers,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const message =
      (data as { error?: string; message?: string })?.error ||
      (data as { message?: string })?.message ||
      `Request failed (${res.status})`;
    const error = new Error(message) as Error & { status?: number };
    error.status = res.status;
    throw error;
  }

  return data as T;
}
