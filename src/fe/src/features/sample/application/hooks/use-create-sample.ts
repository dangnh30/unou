"use client";

import { useMutation } from "@tanstack/react-query";

import type { CreateSampleInput, Sample } from "../../domain";
import { createSample } from "../use-cases/create-sample";
import { useSampleRepository } from "./sample-repository-context";

export const sampleKeys = {
  all: ["samples"] as const,
};

export function useCreateSample() {
  const repository = useSampleRepository();

  return useMutation<Sample, Error, CreateSampleInput>({
    mutationFn: (input) => createSample(repository, input),
    onSuccess: () => {
      // TODO: invalidate sample queries / show notification
    },
  });
}
