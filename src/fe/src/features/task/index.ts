/**
 * Public API of the "task" feature (full reference template).
 * Code outside this feature may ONLY import from "@/features/task".
 */
export type { CreateTaskInput, Task, TaskFilter, TaskPriority, TaskStatus, TaskSummary } from "./domain";
export { useCreateTask, useDeleteTask, useTasks, useToggleTask } from "./application";
export { TaskBoard } from "./presentation";
export { TaskFeatureProvider } from "./task-feature-provider";
