import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const ENV = createEnv({
  server: {
    APP_BASE_URL: z.string().min(1),
    API_BASE_URL: z.string().min(1),
    NEXTAUTH_URL: z.string().min(1),
    AUTH_SECRET: z.string().min(1),
    EXPIRATION_TIME_SESSION: z.string().min(1),
    AUTH_TRUST_HOST: z.string().min(1),
    API_LOCAL_BASE_URL: z.string().min(1),
    APP_ENV: z.string().min(1).nonempty(),
    TOKEN_ENCRYPTION_KEY: z.string().min(1),
    AUTH_GOOGLE_ID: z.string().min(1),
    AUTH_GOOGLE_SECRET: z.string().min(1),
  },
  client: {
    NEXT_PUBLIC_APP_BASE_URL: z.string().min(1),
    NEXT_PUBLIC_API_URL: z.string().min(1),
  },

  experimental__runtimeEnv: {
    NEXT_PUBLIC_APP_BASE_URL: process.env.NEXT_PUBLIC_APP_BASE_URL,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
});
