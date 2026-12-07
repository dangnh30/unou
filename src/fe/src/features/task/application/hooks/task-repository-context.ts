"use client";

import { createContext, useContext } from "react";

import type { TaskRepository } from "../ports/task-repository";

/** DI for the repository port; the implementation is provided by TaskFeatureProvider. */
export const TaskRepositoryContext = createContext<TaskRepository | null>(null);

export function useTaskRepository(): TaskRepository {
  const repository = useContext(TaskRepositoryContext);
  if (!repository) {
    throw new Error("useTaskRepository must be used inside <TaskFeatureProvider>");
  }
  return repository;
}
