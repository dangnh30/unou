import type { CreateTaskInput, Task, TaskPriority, TaskStatus } from "../../domain";
import type {
  CreateTaskRequestDto,
  TaskDto,
  TaskPriorityDto,
  TaskStatusDto,
  UpdateTaskStatusRequestDto,
} from "../dto/task-dto";

const PRIORITY_TO_DOMAIN: Record<TaskPriorityDto, TaskPriority> = { LOW: "low", MEDIUM: "medium", HIGH: "high" };
const PRIORITY_TO_DTO: Record<TaskPriority, TaskPriorityDto> = { low: "LOW", medium: "MEDIUM", high: "HIGH" };
const STATUS_TO_DOMAIN: Record<TaskStatusDto, TaskStatus> = { TODO: "todo", DONE: "done" };
const STATUS_TO_DTO: Record<TaskStatus, TaskStatusDto> = { todo: "TODO", done: "DONE" };

export const taskMapper = {
  toDomain(dto: TaskDto): Task {
    return {
      id: dto.id,
      title: dto.title,
      priority: PRIORITY_TO_DOMAIN[dto.priority],
      status: STATUS_TO_DOMAIN[dto.status],
      createdAt: new Date(dto.createdAt),
      completedAt: dto.completedAt ? new Date(dto.completedAt) : null,
    };
  },
  toCreateRequest(input: CreateTaskInput): CreateTaskRequestDto {
    return { title: input.title, priority: PRIORITY_TO_DTO[input.priority] };
  },
  toStatusRequest(status: TaskStatus): UpdateTaskStatusRequestDto {
    return { status: STATUS_TO_DTO[status] };
  },
};
