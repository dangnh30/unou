/**
 * Public API of the "sample" feature.
 * Code outside this feature may ONLY import from "@/features/sample".
 */
export type { CreateSampleInput, Sample } from "./domain";
export { useCreateSample } from "./application";
export { SampleForm } from "./presentation";
export { SampleFeatureProvider } from "./sample-feature-provider";
