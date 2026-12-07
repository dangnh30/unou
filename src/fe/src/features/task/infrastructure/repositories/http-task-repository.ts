import type { HttpClient } from "@/shared/lib/http";

import type { TaskRepository } from "../../application";
import type { CreateTaskInput, Task, TaskStatus } from "../../domain";
import { taskDtoSchema, taskListDtoSchema } from "../dto/task-dto";
import { taskMapper } from "../mappers/task-mapper";

/** Real backend endpoints (Spring Boot). */
export const TASKS_ENDPOINT = "/api/v1/tasks";

export class HttpTaskRepository implements TaskRepository {
  constructor(private readonly http: HttpClient) {}

  async list(): Promise<Task[]> {
    const dtos = await this.http.get(TASKS_ENDPOINT, { schema: taskListDtoSchema });
    return dtos.map(taskMapper.toDomain);
  }

  async create(input: CreateTaskInput): Promise<Task> {
    const dto = await this.http.post(TASKS_ENDPOINT, taskMapper.toCreateRequest(input), { schema: taskDtoSchema });
    return taskMapper.toDomain(dto);
  }

  async updateStatus(id: string, status: TaskStatus): Promise<Task> {
    const dto = await this.http.patch(
      `${TASKS_ENDPOINT}/${encodeURIComponent(id)}/status`,
      taskMapper.toStatusRequest(status),
      { schema: taskDtoSchema },
    );
    return taskMapper.toDomain(dto);
  }

  async remove(id: string): Promise<void> {
    await this.http.delete<void>(`${TASKS_ENDPOINT}/${encodeURIComponent(id)}`);
  }
}
