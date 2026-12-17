import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const globalForMongo = globalThis as unknown as {
  __mongoClient?: MongoClient;
};

const client =
  globalForMongo.__mongoClient ??
  new MongoClient(process.env.MONGO_URI as string);

if (process.env.NODE_ENV !== "production") {
  globalForMongo.__mongoClient = client;
}

const db = client.db("studiospace");

const appUrl = (process.env.BETTER_AUTH_URL || "http://localhost:3000").replace(
  /\/+$/,
  ""
);
const publicAppUrl = process.env.NEXT_PUBLIC_BETTER_AUTH_URL?.replace(/\/+$/, "");
const vercelUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : null;

export const auth = betterAuth({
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
