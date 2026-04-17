"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { TaskCard } from "./task-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Task } from "./types";

type Column = {
  id: string;
  title: string;
  status: "todo" | "in_progress" | "review" | "done";
};

export function TaskColumn({
  column,
  tasks,
}: {
  column: Column;
  tasks: Task[];
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  return (
    <Card
      className={`bg-zinc-900 border-zinc-800 transition-colors min-h-[500px] ${
        isOver ? "border-blue-500 bg-zinc-950" : ""
      }`}
    >
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{column.title}</CardTitle>
          <span className="text-xs bg-zinc-800 px-3 py-1 rounded-full text-zinc-400">
            {tasks.length}
          </span>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div
          ref={setNodeRef}
          className="min-h-[400px] p-2 rounded-xl transition-all"
        >
          <SortableContext
            id={column.id}
            items={tasks.map((t) => t.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-3">
              {tasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}

              {tasks.length === 0 && (
                <div className="text-center py-16 text-zinc-500 text-sm border border-dashed border-zinc-700 rounded-2xl">
                  Перетащите задачу сюда
                </div>
              )}
            </div>
          </SortableContext>
        </div>
      </CardContent>
    </Card>
  );
}
