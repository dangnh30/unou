import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-4 p-8">
      <h1 className="text-2xl font-semibold">my-app-web</h1>
      <ul className="flex flex-col gap-2">
        <li>
          <Link href="/ovenote" className="text-primary underline underline-offset-4">
            Ovenote · Quản lý tour và sự kiện →
          </Link>
        </li>
        <li>
          <Link href="/tasks" className="text-primary underline underline-offset-4">
            Task: feature mẫu đầy đủ (logic + fake API) →
          </Link>
        </li>
        <li>
          <Link href="/samples" className="text-primary underline underline-offset-4">
            Sample: khung tối giản →
          </Link>
        </li>
      </ul>
    </main>
  );
}
