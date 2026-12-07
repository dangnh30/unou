import type { TaskDto } from "../dto/task-dto";

const HOUR = 60 * 60 * 1000;

/** Seed data for the fake API (wire format, like the real backend). */
export function createTaskFixtures(now: number = Date.now()): TaskDto[] {
  const at = (hoursAgo: number) => new Date(now - hoursAgo * HOUR).toISOString();
  return [
    {
      id: "2f0b6c1e-6a43-4d55-9a7e-0f1c2b3d4e01",
      title: "Đọc tài liệu kiến trúc dự án",
      priority: "HIGH",
      status: "TODO",
      createdAt: at(30),
      completedAt: null,
    },
    {
      id: "2f0b6c1e-6a43-4d55-9a7e-0f1c2b3d4e02",
      title: "Cài đặt môi trường phát triển",
      priority: "MEDIUM",
      status: "DONE",
      createdAt: at(48),
      completedAt: at(26),
    },
    {
      id: "2f0b6c1e-6a43-4d55-9a7e-0f1c2b3d4e03",
      title: "Viết feature đầu tiên theo template",
      priority: "MEDIUM",
      status: "TODO",
      createdAt: at(5),
      completedAt: null,
    },
    {
      id: "2f0b6c1e-6a43-4d55-9a7e-0f1c2b3d4e04",
      title: "Review quy tắc ESLint boundaries",
      priority: "LOW",
      status: "TODO",
      createdAt: at(2),
      completedAt: null,
    },
  ];
}
