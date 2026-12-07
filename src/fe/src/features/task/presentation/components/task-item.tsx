"use client";

import { Trash2 } from "lucide-react";

import { Badge, Button, Checkbox } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";

import { useDeleteTask, useToggleTask } from "../../application";
import type { Task } from "../../domain";
import { errorMessage, PRIORITY_BADGE_VARIANT, PRIORITY_LABEL } from "../task-labels";

const dateFormatter = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short" });

export function TaskItem({ task }: { task: Task }) {
  const toggleTask = useToggleTask();
  const deleteTask = useDeleteTask();
  const isDone = task.status === "done";
  const error = toggleTask.error ?? deleteTask.error;

  return (
    <li className="flex flex-col gap-1 rounded-lg border p-3">
      <div className="flex items-center gap-3">
        <Checkbox
          id={`task-${task.id}`}
          checked={isDone}
          onCheckedChange={() => toggleTask.mutate(task)}
          aria-label={isDone ? "Đánh dấu chưa xong" : "Đánh dấu đã xong"}
        />
        <label
          htmlFor={`task-${task.id}`}
          className={cn("flex-1 cursor-pointer text-sm", isDone && "text-muted-foreground line-through")}
        >
          {task.title}
        </label>
        <Badge variant={PRIORITY_BADGE_VARIANT[task.priority]}>{PRIORITY_LABEL[task.priority]}</Badge>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Xoá công việc"
          disabled={deleteTask.isPending}
          onClick={() => deleteTask.mutate(task.id)}
        >
          <Trash2 />
        </Button>
      </div>
      <p className="pl-7 text-xs text-muted-foreground">
        Tạo lúc {dateFormatter.format(task.createdAt)}
        {task.completedAt && ` · Xong lúc ${dateFormatter.format(task.completedAt)}`}
      </p>
      {error && <p className="pl-7 text-xs text-destructive">{errorMessage(error)}</p>}
    </li>
  );
}
