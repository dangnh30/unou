import { z } from "zod";

import { TASK_PRIORITIES, TASK_TITLE_MAX_LENGTH, TASK_TITLE_MIN_LENGTH } from "../../domain";

/** Form-level validation, reusing the domain constants (instant feedback; the domain re-checks). */
export const taskFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(TASK_TITLE_MIN_LENGTH, `Tiêu đề cần ít nhất ${TASK_TITLE_MIN_LENGTH} ký tự`)
    .max(TASK_TITLE_MAX_LENGTH, `Tiêu đề tối đa ${TASK_TITLE_MAX_LENGTH} ký tự`),
  priority: z.enum(TASK_PRIORITIES),
});

export type TaskFormValues = z.infer<typeof taskFormSchema>;
