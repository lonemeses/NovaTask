"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

type CreateTaskInput = {
  title: string;
  teamId: string;
  status?: "todo" | "in_progress" | "review" | "done";
  priority?: "low" | "medium" | "high" | "urgent";
  description?: string;
};

export async function createTask(input: CreateTaskInput) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Не авторизован");

  const { error } = await supabase.from("tasks").insert({
    title: input.title,
    team_id: input.teamId,
    status: input.status || "todo",
    priority: input.priority || "medium",
    description: input.description,
    created_by: user.id,
  });

  if (error) throw error;

  revalidatePath(`/tasks?team=${input.teamId}`);
  return { success: true };
}

export async function updateTaskStatus(taskId: string, newStatus: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("tasks")
    .update({ status: newStatus, updated_at: new Date().toISOString() })
    .eq("id", taskId);

  if (error) throw error;

  return { success: true };
}
