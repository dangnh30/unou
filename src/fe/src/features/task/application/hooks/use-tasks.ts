"use client";

import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { filterTasks, summarizeTasks, type TaskFilter } from "../../domain";
import { listTasks } from "../use-cases/list-tasks";
import { taskKeys } from "./task-keys";
import { useTaskRepository } from "./task-repository-context";

/** Loads all tasks once; filtering and summary are derived on the client from the cache. */
export function useTasks(filter: TaskFilter = "all") {
  const repository = useTaskRepository();
  const query = useQuery({
    queryKey: taskKeys.list(),
    queryFn: () => listTasks(repository),
  });

  const tasks = useMemo(() => filterTasks(query.data ?? [], filter), [query.data, filter]);
  const summary = useMemo(() => summarizeTasks(query.data ?? []), [query.data]);

  return {
    tasks,
    summary,
    isPending: query.isPending,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
