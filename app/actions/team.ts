"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createTeam(formData: FormData) {
  const supabase = await createClient();
  const name = formData.get("name") as string;

  if (!name || name.trim().length < 3) {
    console.error("Название команды слишком короткое");
    return;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { data: team, error: teamError } = await supabase
    .from("teams")
    .insert({ name: name.trim() })
    .select()
    .single();

  if (teamError) {
    console.error(teamError);
    return;
  }

  const { error: memberError } = await supabase.from("team_members").insert({
    team_id: team.id,
    user_id: user.id,
    role: "owner",
  });

  if (memberError) {
    console.error(memberError);
    return;
  }

  revalidatePath("/dashboard");
  redirect(`/tasks?team=${team.id}`);
}
