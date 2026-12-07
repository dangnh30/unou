/**
 * Task domain model. Pure TypeScript: no React, Next.js or third-party imports.
 */
export const TASK_PRIORITIES = ["low", "medium", "high"] as const;
export type TaskPriority = (typeof TASK_PRIORITIES)[number];

export const TASK_STATUSES = ["todo", "done"] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];

export const TASK_FILTERS = ["all", "active", "done"] as const;
export type TaskFilter = (typeof TASK_FILTERS)[number];

export interface Task {
  readonly id: string;
  readonly title: string;
  readonly priority: TaskPriority;
  readonly status: TaskStatus;
  readonly createdAt: Date;
  readonly completedAt: Date | null;
}

export interface CreateTaskInput {
  readonly title: string;
  readonly priority: TaskPriority;
}

export interface TaskSummary {
  readonly total: number;
  readonly active: number;
  readonly done: number;
  /** 0..100, rounded. */
  readonly completionRate: number;
}
