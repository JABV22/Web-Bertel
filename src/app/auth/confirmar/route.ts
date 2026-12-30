import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const tokenHash = url.searchParams.get("token_hash");
  const destination = new URL("/activar-cuenta", url.origin);
  const code = url.searchParams.get("code");
  const type = url.searchParams.get("type");
  if (code || type === "recovery") {
    const supabase = await createClient();
    const result = code
      ? await supabase.auth.exchangeCodeForSession(code)
      : tokenHash
        ? await supabase.auth.verifyOtp({ token_hash: tokenHash, type: "recovery" })
        : null;
    destination.searchParams.set("modo", "recuperar");
    const user = result?.data?.user;
    if (user && !result.error) {
      const [profile, roles] = await Promise.all([
        supabase.from("profiles").select("status").eq("id", user.id).maybeSingle(),
        supabase.from("user_roles").select("roles!inner(name)").eq("user_id", user.id).eq("roles.name", "admin"),
      ]);
      if (profile.data?.status === "active" && roles.data?.length) return NextResponse.redirect(destination);
      await supabase.auth.signOut({ scope: "local" });
    }
    destination.searchParams.set("error", "recuperacion");
    return NextResponse.redirect(destination);
  }

  if (tokenHash && url.searchParams.get("type") === "invite") {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type: "invite" });
    if (!error) return NextResponse.redirect(destination);
  }

  destination.searchParams.set("error", "invitacion");
  return NextResponse.redirect(destination);
}
