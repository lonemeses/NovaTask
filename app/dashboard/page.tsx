import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { createProfileIfNotExists } from "../actions/profile";
import { Sidebar } from "@/components/layout/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { createTeam } from "../actions/team";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    redirect("/auth/login");
  }

  await createProfileIfNotExists();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", session.user.id)
    .single();

  const { data: teams } = await supabase
    .from("team_members")
    .select("teams(*)")
    .eq("user_id", session.user.id);

  return (
    <div className="flex min-h-screen bg-zinc-950">
      <Sidebar />

      <div className="flex-1 pl-64 p-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">
                Добро пожаловать, {profile?.full_name || "друг"}!
              </h1>
              <p className="text-zinc-400 mt-2">
                Выбери команду или создай новую
              </p>
            </div>
            <form
              action={async () => {
                "use server"; /* logout */
              }}
            >
              <Button variant="outline" type="submit">
                Выйти
              </Button>
            </form>
          </div>

          {/* Форма создания команды */}
          <Card className="mb-12 bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle>Создать новую команду</CardTitle>
            </CardHeader>
            <CardContent>
              <form action={createTeam} className="flex gap-3">
                <Input
                  name="name"
                  placeholder="Название команды (например: Маркетинг Q2)"
                  className="flex-1"
                  required
                />
                <Button type="submit">Создать команду</Button>
              </form>
            </CardContent>
          </Card>

          {/* Список существующих команд */}
          <div>
            <h2 className="text-2xl font-semibold mb-6">Твои команды</h2>
            {teams && teams.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {teams.map((tm: any) => (
                  <Card
                    key={tm.teams.id}
                    className="bg-zinc-900 border-zinc-800 hover:border-blue-600 transition-colors"
                  >
                    <CardContent className="p-8">
                      <h3 className="text-2xl font-medium">{tm.teams.name}</h3>
                      <p className="text-zinc-500 mt-2">Участников: ?</p>
                      <Button asChild className="mt-6">
                        <a href={`/tasks?team=${tm.teams.id}`}>
                          Открыть доску задач
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-zinc-500">
                У тебя пока нет команд. Создай первую выше ↑
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
