import type { Task, TaskFilter } from "../../domain";
import { FILTER_LABEL } from "../task-labels";
import { TaskItem } from "./task-item";

export function TaskList({ tasks, filter }: { tasks: Task[]; filter: TaskFilter }) {
  if (tasks.length === 0) {
    return (
      <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
        Không có công việc nào{filter === "all" ? "" : ` ở mục "${FILTER_LABEL[filter]}"`}.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}
