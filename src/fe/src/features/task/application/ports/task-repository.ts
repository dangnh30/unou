import type { CreateTaskInput, Task, TaskStatus } from "../../domain";

/**
 * Outbound port. Implementations: HttpTaskRepository (real API), MockTaskRepository (fake API).
 */
export interface TaskRepository {
  list(): Promise<Task[]>;
  create(input: CreateTaskInput): Promise<Task>;
  updateStatus(id: string, status: TaskStatus): Promise<Task>;
  remove(id: string): Promise<void>;
}
