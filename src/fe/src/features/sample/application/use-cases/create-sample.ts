import { isValidSampleName, type CreateSampleInput, type Sample } from "../../domain";
import type { SampleRepository } from "../ports/sample-repository";

/**
 * Use case: pure function, receives its dependencies explicitly.
 */
export async function createSample(repository: SampleRepository, input: CreateSampleInput): Promise<Sample> {
  // TODO: replace with real business flow / error type
  if (!isValidSampleName(input.name)) {
    throw new Error("Invalid sample name");
  }
  return repository.create(input);
}
