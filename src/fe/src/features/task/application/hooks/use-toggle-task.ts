"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { sortTasks, toggleTaskStatus, type Task } from "../../domain";
import { toggleTask } from "../use-cases/toggle-task";
import { taskKeys } from "./task-keys";
import { useTaskRepository } from "./task-repository-context";

/** Optimistic update: the UI changes immediately and rolls back if the API fails. */
export function useToggleTask() {
  const repository = useTaskRepository();
  const queryClient = useQueryClient();

  return useMutation<Task, Error, Task, { previous: Task[] | undefined }>({
    mutationFn: (task) => toggleTask(repository, task),
    onMutate: async (task) => {
      await queryClient.cancelQueries({ queryKey: taskKeys.list() });
      const previous = queryClient.getQueryData<Task[]>(taskKeys.list());
      queryClient.setQueryData<Task[]>(taskKeys.list(), (old) =>
        old ? sortTasks(old.map((item) => (item.id === task.id ? toggleTaskStatus(item) : item))) : old,
      );
      return { previous };
    },
    onError: (_error, _task, context) => {
      if (context?.previous) queryClient.setQueryData(taskKeys.list(), context.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: taskKeys.all }),
  });
}
