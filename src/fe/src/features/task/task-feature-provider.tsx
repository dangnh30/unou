"use client";

import { useState, type ReactNode } from "react";

import { env } from "@/config/env";
import { httpClient } from "@/shared/lib/http";

import { TaskRepositoryContext, type TaskRepository } from "./application";
import { HttpTaskRepository, MockTaskRepository } from "./infrastructure";

function createTaskRepository(): TaskRepository {
  return env.NEXT_PUBLIC_USE_MOCK_API ? new MockTaskRepository() : new HttpTaskRepository(httpClient);
}

/**
 * Composition root of the feature: picks the fake or the real API
 * (NEXT_PUBLIC_USE_MOCK_API) and binds it to the repository port.
 */
export function TaskFeatureProvider({ children }: { children: ReactNode }) {
  const [repository] = useState(createTaskRepository);
  return <TaskRepositoryContext value={repository}>{children}</TaskRepositoryContext>;
}
