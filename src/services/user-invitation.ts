import "server-only";
import { createClient } from "@supabase/supabase-js";
import { requireRole } from "@/services/auth";

export async function inviteRegisteredUser(ticket: string, email: string) {
  const { supabase } = await requireRole(["admin"]);
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const projectUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ??
    (productionHost ? `https://${productionHost}` : "http://localhost:3000");
  let delivered = false;
  if (key && projectUrl && URL.canParse(projectUrl) && URL.canParse(siteUrl)) {
    const client = createClient(projectUrl, key, { auth: { persistSession: false, autoRefreshToken: false } });
    try {
      const result = await client.auth.admin.inviteUserByEmail(email, {
        data: { bertel_registration_ticket: ticket },
        redirectTo: new URL("/auth/confirmar", siteUrl).href,
      });
      delivered = !result.error;
    } catch {
      // Consult the registration ticket even when Auth times out.
    }
  }
  const { data, error } = await supabase.rpc("bertel_admin_registration_result", { p_ticket: ticket, p_email: email });
  return { id: typeof data === "string" ? data : null, error, delivered };
}
