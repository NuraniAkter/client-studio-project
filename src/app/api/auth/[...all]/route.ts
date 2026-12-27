import { getAuthState, resetAuth } from "@/lib/auth";

const unavailable = () =>
  new Response(
    JSON.stringify({ error: "Authentication service unavailable. Please try again." }),
    {
      status: 503,
      headers: { "content-type": "application/json" },
    }
  );

async function handle(request: Request): Promise<Response> {
  let retryRequest: Request | null = null;
  try {
    retryRequest = request.clone();
  } catch {
    retryRequest = null;
  }

  for (let attempt = 0; attempt < 2; attempt++) {
    const target = attempt === 0 ? request : retryRequest;
    if (!target) break;

    try {
      const response = await getAuthState().auth.handler(target);
      if (response.status >= 500 && attempt === 0 && retryRequest) {
        console.error(
          "Auth handler returned a server error; resetting the MongoDB connection and retrying."
        );
        await resetAuth();
        continue;
      }
      return response;
    } catch (err) {
      if (attempt === 0 && retryRequest) {
        console.error(
          "Auth handler failed; resetting the MongoDB connection and retrying:",
          err
        );
        await resetAuth();
        continue;
      }
      console.error("Auth handler failed:", err);
      return unavailable();
    }
  }

  return unavailable();
}

export const GET = handle;
export const POST = handle;
export const PATCH = handle;
export const PUT = handle;
export const DELETE = handle;
