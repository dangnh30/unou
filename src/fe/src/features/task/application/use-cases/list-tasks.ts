import { sortTasks, type Task } from "../../domain";
import type { TaskRepository } from "../ports/task-repository";

export async function listTasks(repository: TaskRepository): Promise<Task[]> {
  const tasks = await repository.list();
  return sortTasks(tasks);
}
