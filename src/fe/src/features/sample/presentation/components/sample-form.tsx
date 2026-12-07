"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button, Input, Label } from "@/shared/ui";

import { useCreateSample } from "../../application";
import { sampleFormSchema, type SampleFormValues } from "../schemas/sample-form-schema";

export function SampleForm() {
  const createSample = useCreateSample();
  const form = useForm<SampleFormValues>({
    resolver: zodResolver(sampleFormSchema),
    defaultValues: { name: "" },
  });

  const onSubmit = form.handleSubmit((values) => {
    // TODO: handle success (reset form, toast, redirect...)
    createSample.mutate(values);
  });

  const nameError = form.formState.errors.name?.message;

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
      <div className="flex flex-col gap-2">
        <Label htmlFor="sample-name">Name</Label>
        <Input id="sample-name" aria-invalid={!!nameError} {...form.register("name")} />
        {nameError && <p className="text-sm text-destructive">{nameError}</p>}
      </div>

      {createSample.isError && <p className="text-sm text-destructive">{createSample.error.message}</p>}
      {createSample.isSuccess && <p className="text-sm">Created sample {createSample.data.id}</p>}

      <Button type="submit" disabled={createSample.isPending} className="self-start">
        {createSample.isPending ? "Saving…" : "Create"}
      </Button>
    </form>
  );
}
