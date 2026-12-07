"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { CreateTaskInput, Task } from "../../domain";
import { createTask } from "../use-cases/create-task";
import { taskKeys } from "./task-keys";
import { useTaskRepository } from "./task-repository-context";

export function useCreateTask() {
  const repository = useTaskRepository();
  const queryClient = useQueryClient();

  return useMutation<Task, Error, CreateTaskInput>({
    mutationFn: (input) => createTask(repository, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: taskKeys.all }),
  });
}
