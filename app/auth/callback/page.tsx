import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function CallbackPage() {
  const supabase = await createClient();

  const { error } = await supabase.auth.getSession();

  if (error) {
    redirect("/auth/login?error=auth_callback");
  }

  redirect("/dashboard");
}
