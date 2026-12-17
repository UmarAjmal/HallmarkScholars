/**
 * Server-only env helpers. Import only from Server Components, Route Handlers, or server actions.
 * Client code should use `@/lib/site` for NEXT_PUBLIC_* values.
 */

function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(
      `Missing environment variable: ${name}. Copy .env.example to .env.local and set it.`,
    );
  }
  return value;
}

/** Use when you add secrets (e.g. DATABASE_URL) — not needed for the starter template. */
export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  /** Example: call `env.require("DATABASE_URL")` once you add it to .env.local */
  require: required,
} as const;