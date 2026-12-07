import { toggleTaskStatus, type Task } from "../../domain";
import type { TaskRepository } from "../ports/task-repository";

export async function toggleTask(repository: TaskRepository, task: Task): Promise<Task> {
  const next = toggleTaskStatus(task);
  return repository.updateStatus(task.id, next.status);
}
