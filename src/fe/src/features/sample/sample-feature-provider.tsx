"use client";

import { useState, type ReactNode } from "react";

import { httpClient } from "@/shared/lib/http";

import { SampleRepositoryContext } from "./application";
import { HttpSampleRepository } from "./infrastructure";

/**
 * Composition root of the feature: binds the repository port to its implementation.
 * Swap HttpSampleRepository for a mock here (tests, Storybook...).
 */
export function SampleFeatureProvider({ children }: { children: ReactNode }) {
  const [repository] = useState(() => new HttpSampleRepository(httpClient));
  return <SampleRepositoryContext value={repository}>{children}</SampleRepositoryContext>;
}
