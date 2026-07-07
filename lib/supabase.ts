import { createBrowserClient } from "@supabase/ssr";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

/**
 * Browser client — safe to use in client components. Uses the anon key and
 * respects RLS as the signed-in user.
 *
 * NOTE: server / admin clients live in `lib/supabase-server.ts` because they
 * import `next/headers`, which cannot be pulled into a client bundle.
 */
export function createSupabaseBrowserClient() {
  return createBrowserClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}
