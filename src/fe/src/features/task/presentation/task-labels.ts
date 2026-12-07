import type { TaskFilter, TaskPriority } from "../domain";

export const PRIORITY_LABEL: Record<TaskPriority, string> = { high: "Cao", medium: "Trung bình", low: "Thấp" };

export const PRIORITY_BADGE_VARIANT: Record<TaskPriority, "destructive" | "secondary" | "outline"> = {
  high: "destructive",
  medium: "secondary",
  low: "outline",
};

export const FILTER_LABEL: Record<TaskFilter, string> = { all: "Tất cả", active: "Đang làm", done: "Đã xong" };

export function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Đã có lỗi xảy ra";
}
