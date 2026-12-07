export type TaskField = "title" | "priority";

/** Raised when a task violates a business rule. */
export class TaskValidationError extends Error {
  readonly field: TaskField;

  constructor(field: TaskField, message: string) {
    super(message);
    this.name = "TaskValidationError";
    this.field = field;
  }
}
