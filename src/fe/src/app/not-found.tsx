import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-4 p-8">
      <h1 className="text-xl font-semibold">404 – Page not found</h1>
      <Link href="/" className="text-primary underline underline-offset-4">
        Back to home
      </Link>
    </main>
  );
}
