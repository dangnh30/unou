"use client";

import { useState } from "react";

import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui";

import { useTasks } from "../../application";
import type { TaskFilter } from "../../domain";
import { errorMessage } from "../task-labels";
import { TaskFilterBar } from "./task-filter-bar";
import { TaskForm } from "./task-form";
import { TaskList } from "./task-list";
import { TaskSummary } from "./task-summary";

export function TaskBoard() {
  const [filter, setFilter] = useState<TaskFilter>("all");
  const { tasks, summary, isPending, isError, error, refetch } = useTasks(filter);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Công việc</CardTitle>
        <CardDescription>Feature mẫu đầy đủ: domain rules, use cases, TanStack Query, fake API.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <TaskForm />

        {isPending ? (
          <p className="text-sm text-muted-foreground">Đang tải…</p>
        ) : isError ? (
          <div className="flex items-center gap-3 text-sm text-destructive">
            {errorMessage(error)}
            <Button size="sm" variant="outline" onClick={() => refetch()}>
              Thử lại
            </Button>
          </div>
        ) : (
          <>
            <TaskSummary summary={summary} />
            <TaskFilterBar value={filter} summary={summary} onChange={setFilter} />
            <TaskList tasks={tasks} filter={filter} />
          </>
        )}
      </CardContent>
    </Card>
  );
}
