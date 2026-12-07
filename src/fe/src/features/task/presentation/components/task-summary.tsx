import type { TaskSummary as TaskSummaryModel } from "../../domain";

export function TaskSummary({ summary }: { summary: TaskSummaryModel }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">
          Hoàn thành {summary.done}/{summary.total}
        </span>
        <span className="font-medium">{summary.completionRate}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={summary.completionRate}
        className="h-2 overflow-hidden rounded-full bg-muted"
      >
        <div className="h-full bg-primary transition-all" style={{ width: `${summary.completionRate}%` }} />
      </div>
    </div>
  );
}
