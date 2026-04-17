"use client";

import { useEffect, useState } from "react";
import {
  DndContext,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import { createClient } from "@/lib/supabase/client";
import { updateTaskStatus } from "../actions/task";
import { TaskColumn } from "./task-column";
import { CreateTaskDialog } from "./create-task-dialog";
import { Task } from "./types";

const columns = [
  { id: "todo", title: "Todo", status: "todo" as const },
  { id: "in_progress", title: "In Progress", status: "in_progress" as const },
  { id: "review", title: "Review", status: "review" as const },
  { id: "done", title: "Done", status: "done" as const },
];

export function KanbanBoard({ teamId }: { teamId: string }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const supabase = createClient();

  useEffect(() => {
    async function loadTasks() {
      const { data } = await supabase
        .from("tasks")
        .select("*")
        .eq("team_id", teamId);
      setTasks(data || []);
    }
    loadTasks();
  }, [teamId]);

  // Realtime
  useEffect(() => {
    const channel = supabase
      .channel(`tasks:${teamId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "tasks",
          filter: `team_id=eq.${teamId}`,
        },
        (payload) => {
          if (payload.eventType === "INSERT") {
            setTasks((prev) => [...prev, payload.new as Task]);
          } else if (payload.eventType === "UPDATE") {
            setTasks((prev) =>
              prev.map((task) =>
                task.id === payload.new.id ? (payload.new as Task) : task,
              ),
            );
          } else if (payload.eventType === "DELETE") {
            setTasks((prev) => prev.filter((t) => t.id !== payload.old.id));
          }
        },
      )
      .subscribe();

    // Правильная очистка
    return () => {
      supabase.removeChannel(channel);
    };
  }, [teamId, supabase]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor),
  );

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const activeTask = tasks.find((t) => t.id === active.id);
    if (!activeTask) return;

    // Определяем новую колонку
    const overColumn = columns.find((c) => c.id === over.id);
    const newStatus = overColumn ? overColumn.status : activeTask.status;

    if (newStatus !== activeTask.status) {
      try {
        await updateTaskStatus(active.id as string, newStatus);
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {columns.map((column) => (
          <TaskColumn
            key={column.id}
            column={column}
            tasks={tasks.filter((task) => task.status === column.status)}
          />
        ))}
      </div>

      <CreateTaskDialog teamId={teamId} />
    </DndContext>
  );
}
