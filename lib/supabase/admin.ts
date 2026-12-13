import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Supabase-Client mit Service-Role-Key – umgeht Row Level Security.
 * Nur serverseitig verwenden (Route Handler, Server Actions), niemals im Browser.
 */
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  );
}
