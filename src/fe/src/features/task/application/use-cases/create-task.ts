import { assertValidTaskTitle, type CreateTaskInput, type Task } from "../../domain";
import type { TaskRepository } from "../ports/task-repository";

/** Validates business rules before hitting the repository. */
export async function createTask(repository: TaskRepository, input: CreateTaskInput): Promise<Task> {
  const title = assertValidTaskTitle(input.title);
  return repository.create({ ...input, title });
}
