import { createClient } from "@supabase/supabase-js";

export function logSupabaseError(operation: string, error: unknown) {
  const details =
    typeof error === "object" && error !== null
      ? (error as { code?: unknown; message?: unknown })
      : {};
  const code = typeof details.code === "string" ? details.code : "UNKNOWN";
  let message =
    typeof details.message === "string"
      ? details.message
      : "An unknown Supabase error occurred.";

  for (const sensitiveValue of [
    process.env.SUPABASE_SECRET_KEY,
    process.env.SUPABASE_URL,
  ]) {
    if (sensitiveValue) {
      message = message.replaceAll(sensitiveValue, "[redacted]");
    }
  }

  console.error(`[Supabase] ${operation} failed`, { code, message });
}

export function createSupabaseServerClient() {
  const url = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!url || !secretKey) {
    logSupabaseError("server configuration", {
      code: "MISSING_CONFIGURATION",
      message: `SUPABASE_URL configured: ${Boolean(url)}; SUPABASE_SECRET_KEY configured: ${Boolean(secretKey)}.`,
    });
    throw new Error("Supabase server configuration is missing.");
  }

  try {
    return createClient(url, secretKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });
  } catch (error) {
    logSupabaseError("client initialization", error);
    throw new Error("Supabase server configuration is invalid.");
  }
}
