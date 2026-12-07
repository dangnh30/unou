"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { ApiError } from "@/shared/lib/http";
import { Button, Input, Label } from "@/shared/ui";

import { useCreateTask } from "../../application";
import { TASK_PRIORITIES, TaskValidationError } from "../../domain";
import { taskFormSchema, type TaskFormValues } from "../schemas/task-form-schema";
import { errorMessage, PRIORITY_LABEL } from "../task-labels";

export function TaskForm() {
  const createTask = useCreateTask();
  const form = useForm<TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: { title: "", priority: "medium" },
  });

  const onSubmit = form.handleSubmit((values) =>
    createTask.mutateAsync(values).then(
      () => form.reset({ title: "", priority: values.priority }),
      (error: unknown) => {
        // Map errors from each layer back onto the form.
        if (error instanceof TaskValidationError) {
          form.setError(error.field, { message: error.message });
        } else if (error instanceof ApiError && error.fieldErrors.length > 0) {
          for (const fieldError of error.fieldErrors) {
            if (fieldError.field === "title" || fieldError.field === "priority") {
              form.setError(fieldError.field, { message: fieldError.message });
            }
          }
        } else {
          form.setError("root", { message: errorMessage(error) });
        }
      },
    ),
  );

  const { errors, isSubmitting } = form.formState;

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <div className="flex flex-1 flex-col gap-1.5">
        <Label htmlFor="task-title" className="sr-only">
          Tiêu đề
        </Label>
        <Input
          id="task-title"
          placeholder="Thêm công việc mới…"
          aria-invalid={!!errors.title}
          {...form.register("title")}
        />
        {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
        {errors.root && <p className="text-sm text-destructive">{errors.root.message}</p>}
      </div>

      <Label htmlFor="task-priority" className="sr-only">
        Độ ưu tiên
      </Label>
      <select
        id="task-priority"
        className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        {...form.register("priority")}
      >
        {TASK_PRIORITIES.map((priority) => (
          <option key={priority} value={priority}>
            {PRIORITY_LABEL[priority]}
          </option>
        ))}
      </select>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Đang lưu…" : "Thêm"}
      </Button>
    </form>
  );
}
