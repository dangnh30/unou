import { z } from "zod";

/** Response body of the backend (validated at runtime). */
export const sampleResponseDtoSchema = z.object({
  id: z.string(),
  name: z.string(),
});
export type SampleResponseDto = z.infer<typeof sampleResponseDtoSchema>;

/** Request body sent to the backend. */
export interface CreateSampleRequestDto {
  name: string;
}
