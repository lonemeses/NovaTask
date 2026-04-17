"use client";

import { cn } from "@/lib/utils";
import { Home, Kanban, Calendar, Users, Bot } from "lucide-react";
import Link from "next/link";

const navItems = [
  { href: "/dashboard", label: "Дашборд", icon: Home },
  { href: "/tasks", label: "Задачи", icon: Kanban },
  { href: "/calendar", label: "Календарь", icon: Calendar },
  { href: "/team", label: "Команда", icon: Users },
  { href: "/ai", label: "ИИ Ассистент", icon: Bot },
];

export function Sidebar() {
  return (
    <div className="w-64 border-r border-zinc-800 h-screen p-6 fixed">
      <div className="flex items-center gap-3 mb-12">
        <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
          <span className="text-white font-bold text-xl">N</span>
        </div>
        <span className="font-semibold text-2xl">NovaTask</span>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-zinc-900 hover:text-white transition-colors",
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
