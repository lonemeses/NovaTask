// app/tasks/page.tsx
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { KanbanBoard } from "./kanban-board";
import { Sidebar } from "@/components/layout/sidebar";

type SearchParams = Promise<{ team?: string }>;

export default async function TasksPage({
  searchParams,
}: {
  searchParams: SearchParams; // ← важно: тип как Promise
}) {
  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    redirect("/auth/login");
  }

  // ← Вот исправление
  const resolvedSearchParams = await searchParams;
  const teamId = resolvedSearchParams.team;

  if (!teamId) {
    redirect("/dashboard");
  }

  // Проверяем членство в команде
  const { data: membership } = await supabase
    .from("team_members")
    .select("role")
    .eq("team_id", teamId)
    .eq("user_id", session.user.id)
    .single();

  if (!membership) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-screen bg-zinc-950">
      <Sidebar />
      <div className="flex-1 pl-64 p-8 overflow-auto">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-4xl font-bold">Задачи команды</h1>
              <p className="text-zinc-400 mt-2">
                Realtime Kanban • Drag & Drop
              </p>
            </div>
          </div>

          <KanbanBoard teamId={teamId} />
        </div>
      </div>
    </div>
  );
}
