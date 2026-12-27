import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const appUrl = (process.env.BETTER_AUTH_URL || "http://localhost:3000").replace(
  /\/+$/,
  ""
);
const publicAppUrl = process.env.NEXT_PUBLIC_BETTER_AUTH_URL?.replace(/\/+$/, "");
const vercelUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : null;

function buildAuth(client: MongoClient) {
  const db = client.db("studiospace");

  return betterAuth({
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL: appUrl,
    trustedOrigins: Array.from(
      new Set(
        [
          appUrl,
          publicAppUrl,
          vercelUrl,
          "http://localhost:3000",
          "http://127.0.0.1:3000",
          "http://localhost:8000",
        ].filter(Boolean) as string[]
      )
    ),
    emailAndPassword: {
      enabled: true,
      autoSignIn: false,
    },
    session: {
      cookieCache: {
        enabled: true,
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60, // 30 days
      },
    },
    plugins: [jwt()],
    socialProviders: {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID as string,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      },
    },
    database: mongodbAdapter(db, {
      client,
    }),
  });
}

type AuthState = {
  client: MongoClient;
  auth: ReturnType<typeof buildAuth>;
};

const globalForAuth = globalThis as unknown as {
  __studioAuth?: AuthState;
};

function createAuthState(): AuthState {
  // Small pools and short timeouts keep serverless cold starts from
  // exhausting the MongoDB connection limit or hanging for 30s.
  const client = new MongoClient(process.env.MONGO_URI as string, {
    maxPoolSize: 10,
    minPoolSize: 0,
    maxIdleTimeMS: 60_000,
    connectTimeoutMS: 10_000,
    serverSelectionTimeoutMS: 10_000,
  });
  return { client, auth: buildAuth(client) };
}

export function getAuthState(): AuthState {
  if (!globalForAuth.__studioAuth) {
    globalForAuth.__studioAuth = createAuthState();
  }
  return globalForAuth.__studioAuth;
}

/**
 * Drop the current MongoClient/auth instance (e.g. after the driver's topology
 * was closed by a transient network failure) so the next call reconnects.
 */
export async function resetAuth(): Promise<void> {
  const previous = globalForAuth.__studioAuth;
  globalForAuth.__studioAuth = undefined;
  if (!previous) return;
  try {
    await Promise.race([
      previous.client.close(),
      new Promise((resolve) => setTimeout(resolve, 1000)),
    ]);
  } catch {
    // ignore close errors on an already-broken client
  }
}

/**
 * Proxy that always delegates to the current auth instance, so callers keep
 * working after resetAuth() swaps in a fresh connection.
 */
export const auth: ReturnType<typeof buildAuth> = new Proxy(
  function () {} as unknown as ReturnType<typeof buildAuth>,
  {
    has(_target, prop) {
      return prop in getAuthState().auth;
    },
    get(_target, prop) {
      const current = getAuthState().auth as unknown as Record<
        PropertyKey,
        unknown
      >;
      const value = current[prop];
      return typeof value === "function"
        ? (value as (...args: unknown[]) => unknown).bind(current)
        : value;
    },
    apply(_target, _thisArg, args) {
      const current = getAuthState().auth as unknown as (
        ...a: unknown[]
      ) => unknown;
      return current(...args);
    },
  }
) as ReturnType<typeof buildAuth>;
