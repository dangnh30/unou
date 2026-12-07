import { z } from "zod";

/**
 * Environment variables, validated once at startup.
 * NEXT_PUBLIC_* values are inlined at build time, so they must be read
 * with the literal `process.env.NEXT_PUBLIC_XXX` expression.
 */
const envSchema = z.object({
  NEXT_PUBLIC_API_URL: z.url().default("http://localhost:8080"),
  /** true = features that support it use their in-memory fake API instead of the backend. */
  NEXT_PUBLIC_USE_MOCK_API: z.stringbool().default(true),
});

const parsed = envSchema.safeParse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  NEXT_PUBLIC_USE_MOCK_API: process.env.NEXT_PUBLIC_USE_MOCK_API,
});

if (!parsed.success) {
  throw new Error(`Invalid environment variables:\n${z.prettifyError(parsed.error)}`);
}

export const env = parsed.data;
export type Env = typeof env;
