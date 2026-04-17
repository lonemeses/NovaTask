"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createProfileIfNotExists() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: "No user" };

  const { data: existing } = await supabase
    .from("profiles")
    .select("id")
    .eq("id", user.id)
    .single();

  if (existing) return { success: true };

  const { error } = await supabase.from("profiles").insert({
    id: user.id,
    full_name: user.user_metadata?.full_name || user.email?.split("@")[0],
    avatar_url: user.user_metadata?.avatar_url,
  });

  if (error) console.error("Profile creation error:", error);

  revalidatePath("/dashboard");
  return { success: !error };
}
