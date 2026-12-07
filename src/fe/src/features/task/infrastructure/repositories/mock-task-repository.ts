import type { TaskRepository } from "../../application";
import type { CreateTaskInput, Task, TaskStatus } from "../../domain";
import { taskDtoSchema, taskListDtoSchema } from "../dto/task-dto";
import { taskMapper } from "../mappers/task-mapper";
import { fakeTaskApi } from "../mock/fake-task-api";

/**
 * Same contract as HttpTaskRepository, backed by the in-memory fake API.
 * Responses go through the SAME Zod schemas and mapper as the real API,
 * so switching to the backend only changes the transport.
 */
export class MockTaskRepository implements TaskRepository {
  async list(): Promise<Task[]> {
    const dtos = taskListDtoSchema.parse(await fakeTaskApi.list());
    return dtos.map(taskMapper.toDomain);
  }

  async create(input: CreateTaskInput): Promise<Task> {
    const dto = taskDtoSchema.parse(await fakeTaskApi.create(taskMapper.toCreateRequest(input)));
    return taskMapper.toDomain(dto);
  }

  async updateStatus(id: string, status: TaskStatus): Promise<Task> {
    const dto = taskDtoSchema.parse(await fakeTaskApi.updateStatus(id, taskMapper.toStatusRequest(status)));
    return taskMapper.toDomain(dto);
  }

  async remove(id: string): Promise<void> {
    await fakeTaskApi.remove(id);
  }
}
