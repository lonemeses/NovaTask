// app/api/ai/route.ts
import { streamText } from "ai";
import { google } from "@ai-sdk/google";
import { createClient } from "@/lib/supabase/server";
import { createTask } from "../../actions/task";
import { z } from "zod";

export async function POST(req: Request) {
  const { messages } = await req.json();

  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  let currentTeamId: string | null = null;
  if (session?.user?.id) {
    const { data: member } = await supabase
      .from("team_members")
      .select("team_id")
      .eq("user_id", session.user.id)
      .limit(1)
      .single();
    currentTeamId = member?.team_id || null;
  }

  const result = streamText({
    model: google("gemini-2.5-flash"), // или 'gemini-3-flash' если доступен

    system: `Ты — полезный ИИ-ассистент NovaTask. 
Отвечай на русском языке, дружелюбно и по делу.
Если пользователь просит создать задачи — используй инструмент createTasks.`,

    messages,

    tools: {
      createTasks: {
        description:
          "Создать одну или несколько новых задач в команде пользователя",
        inputSchema: z.object({
          tasks: z.array(
            z.object({
              title: z.string().describe("Название задачи"),
              description: z.string().optional().describe("Описание"),
              priority: z
                .enum(["low", "medium", "high", "urgent"])
                .default("medium"),
              due_date: z.string().optional().describe("Дедлайн YYYY-MM-DD"),
            }),
          ),
        }),
        execute: async ({ tasks }) => {
          if (!currentTeamId) {
            return {
              success: false,
              message: "Сначала выбери или создай команду.",
            };
          }

          const created: string[] = [];
          for (const task of tasks) {
            try {
              await createTask({
                title: task.title,
                description: task.description,
                teamId: currentTeamId,
                status: "todo",
                priority: task.priority,
              });
              created.push(`"${task.title}"`);
            } catch (err) {
              console.error(err);
            }
          }

          return {
            success: true,
            message: `✅ Создано ${created.length} задач: ${created.join(", ")}`,
          };
        },
      },
    },
  });

  return result.toTextStreamResponse();
}
