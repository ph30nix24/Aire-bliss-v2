/**
 * Public client-safe environment configuration.
 *
 * Security boundary:
 * Never reference SUPABASE_SERVICE_ROLE_KEY or private server secrets in this file,
 * as values exported here may be bundled into client components.
 */
export const publicEnv = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
} as const;
