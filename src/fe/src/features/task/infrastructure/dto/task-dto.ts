import { z } from "zod";

/** Wire format of the backend (Java enums are UPPER_CASE, dates are ISO-8601 strings). */
export const taskPriorityDtoSchema = z.enum(["LOW", "MEDIUM", "HIGH"]);
export type TaskPriorityDto = z.infer<typeof taskPriorityDtoSchema>;

export const taskStatusDtoSchema = z.enum(["TODO", "DONE"]);
export type TaskStatusDto = z.infer<typeof taskStatusDtoSchema>;

export const taskDtoSchema = z.object({
  id: z.string(),
  title: z.string(),
  priority: taskPriorityDtoSchema,
  status: taskStatusDtoSchema,
  createdAt: z.iso.datetime(),
  completedAt: z.iso.datetime().nullable(),
});
export type TaskDto = z.infer<typeof taskDtoSchema>;

export const taskListDtoSchema = z.array(taskDtoSchema);

export interface CreateTaskRequestDto {
  title: string;
  priority: TaskPriorityDto;
}

export interface UpdateTaskStatusRequestDto {
  status: TaskStatusDto;
}
