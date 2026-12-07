import { Button } from "@/shared/ui";

import { TASK_FILTERS, type TaskFilter, type TaskSummary } from "../../domain";
import { FILTER_LABEL } from "../task-labels";

interface TaskFilterBarProps {
  value: TaskFilter;
  summary: TaskSummary;
  onChange: (filter: TaskFilter) => void;
}

export function TaskFilterBar({ value, summary, onChange }: TaskFilterBarProps) {
  const count: Record<TaskFilter, number> = { all: summary.total, active: summary.active, done: summary.done };

  return (
    <div role="tablist" aria-label="Lọc công việc" className="flex gap-2">
      {TASK_FILTERS.map((filter) => (
        <Button
          key={filter}
          role="tab"
          aria-selected={value === filter}
          size="sm"
          variant={value === filter ? "default" : "outline"}
          onClick={() => onChange(filter)}
        >
          {FILTER_LABEL[filter]} ({count[filter]})
        </Button>
      ))}
    </div>
  );
}
