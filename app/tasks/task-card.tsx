"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Calendar } from "lucide-react";
import { format } from "date-fns";
import { Task } from "./types";

const priorityColors = {
  low: "bg-green-500/10 text-green-500",
  medium: "bg-yellow-500/10 text-yellow-500",
  high: "bg-orange-500/10 text-orange-500",
  urgent: "bg-red-500/10 text-red-500",
};

export function TaskCard({ task }: { task: Task }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow bg-zinc-900 border-zinc-800"
    >
      <CardContent className="p-4">
        <div className="flex justify-between items-start">
          <h3 className="font-medium leading-tight">{task.title}</h3>
          <Badge
            className={priorityColors[task.priority]}
            variant={"secondary"}
          >
            {task.priority}
          </Badge>
        </div>

        {task.description && (
          <p className="text-sm text-zinc-400 mt-3 line-clamp-2">
            {task.description}
          </p>
        )}

        {task.due_date && (
          <div className="flex items-center gap-1.5 mt-4 text-xs text-zinc-500">
            <Calendar className="w-3.5 h-3.5" />
            {format(new Date(task.due_date), "dd MMM")}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
