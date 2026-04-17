import { Sidebar } from "@/components/layout/sidebar";
import { AIChat } from "./ai-chat";

export default function AIPage() {
  return (
    <div className="flex min-h-screen bg-zinc-950">
      <Sidebar />
      <div className="flex-1 pl-64 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <h1 className="text-4xl font-bold">ИИ Ассистент</h1>
            <p className="text-zinc-400 mt-2">
              Помощник, который понимает естественный язык и работает с твоими
              задачами
            </p>
          </div>

          <AIChat />
        </div>
      </div>
    </div>
  );
}
