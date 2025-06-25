import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {
    NODE_ENV: z.enum(["development", "production", "test"]),
    VERCEL_URL: z.string().optional(),
  },
  client: {
    // Add client-side environment variables here
  },
  runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
    VERCEL_URL: process.env.VERCEL_URL,
  },
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
});
