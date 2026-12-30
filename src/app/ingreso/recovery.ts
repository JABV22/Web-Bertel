"use server";

import { createClient as createServiceClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

export async function requestAdminRecovery(input: string) {
  const email = z.string().trim().email().max(254).safeParse(input);
  if (!email.success) return false;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!key || !url) return false;
  const service = createServiceClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await service.from("user_roles")
    .select("user_id, roles!inner(name)").eq("roles.name", "admin");
  if (error) return false;
  for (const { user_id } of data) {
    const { data: { user }, error: lookupError } = await service.auth.admin.getUserById(user_id);
    if (lookupError || user?.email?.toLowerCase() !== email.data.toLowerCase()) continue;
    const { data: profile } = await service.from("profiles")
      .select("status").eq("id", user_id).maybeSingle();
    if (profile?.status !== "active") break;
    const client = await createClient();
    const { error: sendError } = await client.auth.resetPasswordForEmail(user.email, {
      redirectTo: "https://web-bertel.vercel.app/auth/confirmar",
    });
    if (sendError && sendError.status && sendError.status >= 500) return false;
    break;
  }
  return true;
}
