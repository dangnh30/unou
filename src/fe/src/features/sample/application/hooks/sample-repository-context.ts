"use client";

import { createContext, useContext } from "react";

import type { SampleRepository } from "../ports/sample-repository";

/**
 * Dependency injection for the repository port.
 * The concrete implementation is provided by SampleFeatureProvider (feature root).
 */
export const SampleRepositoryContext = createContext<SampleRepository | null>(null);

export function useSampleRepository(): SampleRepository {
  const repository = useContext(SampleRepositoryContext);
  if (!repository) {
    throw new Error("useSampleRepository must be used inside <SampleFeatureProvider>");
  }
  return repository;
}
