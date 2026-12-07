import { SampleFeatureProvider, SampleForm } from "@/features/sample";

export default function SamplesPage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-8">
      <h1 className="text-2xl font-semibold">Samples</h1>
      <SampleFeatureProvider>
        <SampleForm />
      </SampleFeatureProvider>
    </main>
  );
}
