import type { Task, TaskFilter, TaskPriority, TaskSummary } from "./task";
import { TaskValidationError } from "./task-errors";

export const TASK_TITLE_MIN_LENGTH = 3;
export const TASK_TITLE_MAX_LENGTH = 120;

/** Trims and collapses inner whitespace. */
export function normalizeTaskTitle(title: string): string {
  return title.trim().replace(/\s+/g, " ");
}

/** Returns the normalised title or throws TaskValidationError. */
export function assertValidTaskTitle(title: string): string {
  const normalized = normalizeTaskTitle(title);
  if (normalized.length < TASK_TITLE_MIN_LENGTH) {
    throw new TaskValidationError("title", `Tiêu đề cần ít nhất ${TASK_TITLE_MIN_LENGTH} ký tự`);
  }
  if (normalized.length > TASK_TITLE_MAX_LENGTH) {
    throw new TaskValidationError("title", `Tiêu đề tối đa ${TASK_TITLE_MAX_LENGTH} ký tự`);
  }
  return normalized;
}

/** todo → done (stamps completedAt), done → todo (clears it). Immutable. */
export function toggleTaskStatus(task: Task, now: Date = new Date()): Task {
  return task.status === "done"
    ? { ...task, status: "todo", completedAt: null }
    : { ...task, status: "done", completedAt: now };
}

const PRIORITY_RANK: Record<TaskPriority, number> = { high: 0, medium: 1, low: 2 };

/** Active first, then by priority (high → low), then newest first. Returns a new array. */
export function sortTasks(tasks: readonly Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    if (a.status !== b.status) return a.status === "todo" ? -1 : 1;
    const byPriority = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
    if (byPriority !== 0) return byPriority;
    return b.createdAt.getTime() - a.createdAt.getTime();
  });
}

export function filterTasks(tasks: readonly Task[], filter: TaskFilter): Task[] {
  switch (filter) {
    case "active":
      return tasks.filter((task) => task.status === "todo");
    case "done":
      return tasks.filter((task) => task.status === "done");
    case "all":
      return [...tasks];
  }
}

export function summarizeTasks(tasks: readonly Task[]): TaskSummary {
  const total = tasks.length;
  const done = tasks.filter((task) => task.status === "done").length;
  return {
    total,
    done,
    active: total - done,
    completionRate: total === 0 ? 0 : Math.round((done / total) * 100),
  };
}
