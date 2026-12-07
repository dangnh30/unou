import { z } from "zod";

import { SAMPLE_NAME_MAX_LENGTH } from "../../domain";

export const sampleFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(SAMPLE_NAME_MAX_LENGTH),
});

export type SampleFormValues = z.infer<typeof sampleFormSchema>;
