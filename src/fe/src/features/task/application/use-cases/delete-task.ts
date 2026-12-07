import type { TaskRepository } from "../ports/task-repository";

export async function deleteTask(repository: TaskRepository, id: string): Promise<void> {
  await repository.remove(id);
}
