import type { Metadata } from "next";

import { TaskBoard, TaskFeatureProvider } from "@/features/task";

export const metadata: Metadata = { title: "Công việc · my-app-web" };

export default function TasksPage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-8">
      <TaskFeatureProvider>
        <TaskBoard />
      </TaskFeatureProvider>
    </main>
  );
}
