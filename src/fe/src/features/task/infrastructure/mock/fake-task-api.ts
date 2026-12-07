import { ApiError } from "@/shared/lib/http";

import type { CreateTaskRequestDto, TaskDto, UpdateTaskStatusRequestDto } from "../dto/task-dto";
import { createTaskFixtures } from "./task-fixtures";

/**
 * In-memory fake of the backend `/api/v1/tasks` endpoints.
 * Behaves like the real API: network latency, JSON (de)serialisation, and
 * ProblemDetail-style errors (404 not found, 409 duplicate title).
 * State lives for the browser session (reload = reset).
 */
const LATENCY_MS = 350;

let store: TaskDto[] = createTaskFixtures();

const delay = (ms = LATENCY_MS) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Simulates the wire: callers never get a reference to the store. */
const toWire = (value: unknown): unknown => JSON.parse(JSON.stringify(value));

function findIndexOrThrow(id: string): number {
  const index = store.findIndex((task) => task.id === id);
  if (index < 0) {
    throw new ApiError({ status: 404, title: "Resource not found", detail: `Task ${id} not found` });
  }
  return index;
}

export const fakeTaskApi = {
  /** GET /api/v1/tasks */
  async list(): Promise<unknown> {
    await delay();
    return toWire(store);
  },

  /** POST /api/v1/tasks */
  async create(body: CreateTaskRequestDto): Promise<unknown> {
    await delay();
    const duplicate = store.some((task) => task.title.toLowerCase() === body.title.toLowerCase());
    if (duplicate) {
      throw new ApiError({
        status: 409,
        title: "Conflict",
        detail: "A task with this title already exists",
        fieldErrors: [{ field: "title", message: "Tiêu đề này đã tồn tại" }],
      });
    }
    const created: TaskDto = {
      id: crypto.randomUUID(),
      title: body.title,
      priority: body.priority,
      status: "TODO",
      createdAt: new Date().toISOString(),
      completedAt: null,
    };
    store = [created, ...store];
    return toWire(created);
  },

  /** PATCH /api/v1/tasks/{id}/status */
  async updateStatus(id: string, body: UpdateTaskStatusRequestDto): Promise<unknown> {
    await delay();
    const index = findIndexOrThrow(id);
    const current = store[index]!;
    const updated: TaskDto = {
      ...current,
      status: body.status,
      completedAt: body.status === "DONE" ? new Date().toISOString() : null,
    };
    store = store.map((task, i) => (i === index ? updated : task));
    return toWire(updated);
  },

  /** DELETE /api/v1/tasks/{id} */
  async remove(id: string): Promise<void> {
    await delay();
    findIndexOrThrow(id);
    store = store.filter((task) => task.id !== id);
  },

  /** Restores the seed data (useful in tests / Storybook). */
  reset(): void {
    store = createTaskFixtures();
  },
};
