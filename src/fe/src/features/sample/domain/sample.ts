/**
 * Domain model. Pure TypeScript: no React, Next.js or third-party imports.
 */
export interface Sample {
  readonly id: string;
  readonly name: string;
}

export interface CreateSampleInput {
  readonly name: string;
}

export const SAMPLE_NAME_MAX_LENGTH = 255;

/** Business rule: a sample name must be non-blank and within the max length. */
export function isValidSampleName(name: string): boolean {
  // TODO: refine the business rule
  const trimmed = name.trim();
  return trimmed.length > 0 && trimmed.length <= SAMPLE_NAME_MAX_LENGTH;
}
