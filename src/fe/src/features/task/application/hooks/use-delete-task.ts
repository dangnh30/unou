"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { Task } from "../../domain";
import { deleteTask } from "../use-cases/delete-task";
import { taskKeys } from "./task-keys";
import { useTaskRepository } from "./task-repository-context";

/** Optimistic removal with rollback on error. */
export function useDeleteTask() {
  const repository = useTaskRepository();
  const queryClient = useQueryClient();

  return useMutation<void, Error, string, { previous: Task[] | undefined }>({
    mutationFn: (id) => deleteTask(repository, id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: taskKeys.list() });
      const previous = queryClient.getQueryData<Task[]>(taskKeys.list());
      queryClient.setQueryData<Task[]>(taskKeys.list(), (old) => old?.filter((task) => task.id !== id));
      return { previous };
    },
    onError: (_error, _id, context) => {
      if (context?.previous) queryClient.setQueryData(taskKeys.list(), context.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: taskKeys.all }),
  });
}
