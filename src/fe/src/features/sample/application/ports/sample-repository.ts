import type { CreateSampleInput, Sample } from "../../domain";

/**
 * Outbound port. Implemented in infrastructure (e.g. HttpSampleRepository).
 */
export interface SampleRepository {
  create(input: CreateSampleInput): Promise<Sample>;
}
