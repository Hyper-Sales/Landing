import { z } from "zod";

// Server-only secrets (never exposed to browser)
const serverSchema = z.object({
  ENVIRONMENT: z.enum(["development", "staging", "production"]),
  RESEND_API_KEY: z.string().min(1),
  API_URL: z.url(),
  LIVEKIT_URL: z.string().min(1),
  LIVEKIT_API_KEY: z.string().min(1),
  LIVEKIT_API_SECRET: z.string().min(1),
  LIVEKIT_AGENT_NAME: z.string().min(1),
  SUPABASE_SECRET_KEY: z.string().min(1),

  APPLICATIONS_TO: z.string().optional(),
  APPLICATIONS_FROM: z.string().optional(),
});

// Public vars (exposed to browser)
const clientSchema = z.object({
  NEXT_PUBLIC_PROJECT_NAME: z.string().min(1),
  NEXT_PUBLIC_CONTACT_MAIL: z.string().min(1),
  NEXT_PUBLIC_URL: z.url(),
  NEXT_PUBLIC_APP_URL: z.url(),
  NEXT_PUBLIC_WIDGETS_URL: z.url(),
  NEXT_PUBLIC_VERSION: z.string().min(1),

  NEXT_PUBLIC_WIDGET_ID: z.string().min(1),

  NEXT_PUBLIC_SUPABASE_URL: z.url(),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().min(1),

  NEXT_PUBLIC_CAREERS_MAIL: z.string().min(1),
  NEXT_PUBLIC_PRESS_MAIL: z.string().min(1),
  NEXT_PUBLIC_PARTNERS_MAIL: z.string().min(1),
});

type ServerEnv = z.infer<typeof serverSchema>;
let _serverEnv: ServerEnv | null = null;

const isBuildPhase = process.env.NEXT_PHASE === "phase-production-build";

export const serverEnv = new Proxy({} as ServerEnv, {
  get(_, key: string) {
    // Skip validation during build - server vars aren't available
    if (isBuildPhase) {
      return undefined;
    }

    if (!_serverEnv) {
      _serverEnv = serverSchema.parse(process.env);
    }
    return _serverEnv[key as keyof ServerEnv];
  },
});

export const clientEnv = clientSchema.parse({
  NEXT_PUBLIC_PROJECT_NAME: process.env.NEXT_PUBLIC_PROJECT_NAME,
  NEXT_PUBLIC_CONTACT_MAIL: process.env.NEXT_PUBLIC_CONTACT_MAIL,
  NEXT_PUBLIC_URL: process.env.NEXT_PUBLIC_URL,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_WIDGETS_URL: process.env.NEXT_PUBLIC_WIDGETS_URL,
  NEXT_PUBLIC_VERSION: process.env.NEXT_PUBLIC_VERSION,
  NEXT_PUBLIC_WIDGET_ID: process.env.NEXT_PUBLIC_WIDGET_ID,
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  NEXT_PUBLIC_CAREERS_MAIL: process.env.NEXT_PUBLIC_CAREERS_MAIL,
  NEXT_PUBLIC_PRESS_MAIL: process.env.NEXT_PUBLIC_PRESS_MAIL,
  NEXT_PUBLIC_PARTNERS_MAIL: process.env.NEXT_PUBLIC_PARTNERS_MAIL,
});
