# my-app-web — Next.js Clean Architecture skeleton

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript strict · pnpm · Tailwind CSS 4 + shadcn/ui · TanStack Query · Zod · React Hook Form

> Đây là **khung** dự án với 2 feature mẫu:
>
> - **`task`** (`/tasks`): **template đầy đủ** để copy khi làm feature mới. Có domain rules, use cases, TanStack Query (kèm optimistic update), form RHF + Zod, xử lý lỗi từng tầng, và **fake API** chạy không cần backend.
> - **`sample`** (`/samples`): khung tối giản xuyên các tầng, nối với endpoint thật `POST /api/v1/samples` (thân hàm BE còn `TODO`).

## Kiến trúc

```
src/
├── app/            Routing only (page, layout, loading, error, not-found). Pages thin.
├── features/
│   └── <feature>/
│       ├── domain/          Types + pure business rules. No React/Next/libs.
│       ├── application/     Ports (repository interfaces), use cases, hooks (TanStack Query).
│       ├── infrastructure/  Repository implementations (HTTP), DTO + Zod schema, mappers.
│       ├── presentation/    Feature UI components & forms. Only calls application hooks.
│       ├── <feature>-feature-provider.tsx   Composition root: binds port → implementation.
│       └── index.ts         PUBLIC API — the only entry point for the rest of the app.
├── shared/
│   ├── ui/          Shared components (shadcn/ui: Button, Input, Label…)
│   ├── lib/http/    HTTP client (the only `fetch` caller) + ApiError
│   ├── lib/utils/   cn() and other helpers
│   └── hooks/  types/  constants/
├── config/env.ts    Environment variables validated with Zod
└── providers/       Global providers (QueryClientProvider…), mounted in app/layout.tsx
```

### Hướng phụ thuộc

```
presentation ──► application ──► domain
infrastructure ─┘      ▲
                       │ (implements ports)
feature root (index.ts, provider) ──► all its layers
app ──► features/*/index.ts, shared, providers, config
```

### Feature template `task`

```
src/features/task/
├── domain/          task.ts (model, enum), task-rules.ts (validate, toggle, sort, filter, summary), task-errors.ts
├── application/     ports/task-repository.ts
│                    use-cases/{list,create,toggle,delete}-task(s).ts
│                    hooks/use-tasks.ts, use-create-task.ts, use-toggle-task.ts, use-delete-task.ts, task-keys.ts
├── infrastructure/  dto/task-dto.ts (Zod), mappers/task-mapper.ts
│                    repositories/http-task-repository.ts   ← API thật /api/v1/tasks
│                    repositories/mock-task-repository.ts   ← cùng contract, dùng fake API
│                    mock/fake-task-api.ts, mock/task-fixtures.ts
├── presentation/    components/task-board.tsx, task-form.tsx, task-list.tsx, task-item.tsx, ...
├── task-feature-provider.tsx   chọn Mock/Http theo NEXT_PUBLIC_USE_MOCK_API
└── index.ts
```

Fake API (`infrastructure/mock/fake-task-api.ts`) mô phỏng backend: độ trễ mạng, dữ liệu dạng JSON wire format (enum `UPPER_CASE`, ngày ISO), lỗi `404` và `409` (trùng tiêu đề) kiểu `ProblemDetail`. `MockTaskRepository` đi qua **cùng Zod schema và mapper** với `HttpTaskRepository`, nên khi backend có `/api/v1/tasks` chỉ cần đặt `NEXT_PUBLIC_USE_MOCK_API=false`.

### Luồng của feature tối giản `sample`

```
app/samples/page.tsx                  (Server Component)
 └─ <SampleFeatureProvider>           feature root: new HttpSampleRepository(httpClient)
     └─ <SampleForm>                  presentation ("use client", RHF + Zod)
         └─ useCreateSample()         application hook (useMutation)
             └─ createSample(repo, input)        application use case
                 └─ SampleRepository.create()    port
                     └─ HttpSampleRepository     infrastructure
                         └─ httpClient.post("/api/v1/samples")  shared/lib/http
```

### Quy tắc (ESLint chặn khi chạy `pnpm lint`)

| Quy tắc                                                         | Cơ chế                                                 |
| --------------------------------------------------------------- | ------------------------------------------------------ |
| Phụ thuộc chỉ hướng vào trong giữa các tầng                     | `eslint-plugin-boundaries` (`boundaries/dependencies`) |
| Feature chỉ được dùng feature khác qua `index.ts`               | `boundaries/dependencies`                              |
| `app/` chỉ import `@/features/<x>` (index), không import nội bộ | `boundaries/dependencies`                              |
| `domain/` không import React, Next hay thư viện ngoài           | `no-restricted-imports`                                |
| Không gọi `fetch` ngoài `src/shared/lib/http`                   | `no-restricted-globals`                                |
| Mọi file trong `src/` phải thuộc một tầng đã khai báo           | `boundaries/no-unknown-files`                          |

Mặc định dùng Server Component; chỉ những file cần state/hook/event mới có `"use client"` (form, hooks, providers).

Path alias: `@/features/*`, `@/shared/*`, `@/config/*`, `@/providers`.

## Yêu cầu

- Node.js 24+
- pnpm (qua Corepack: `corepack enable`)

## Chạy

```bash
cp .env.example .env.local      # chỉnh NEXT_PUBLIC_API_URL nếu cần
pnpm install
pnpm dev                        # http://localhost:3000
```

| Lệnh                                | Mô tả                             |
| ----------------------------------- | --------------------------------- |
| `pnpm dev`                          | Dev server                        |
| `pnpm build` / `pnpm start`         | Build và chạy production          |
| `pnpm lint` / `pnpm lint:fix`       | ESLint (gồm kiểm tra kiến trúc)   |
| `pnpm typecheck`                    | Sinh route types + `tsc --noEmit` |
| `pnpm format` / `pnpm format:check` | Prettier                          |

### Biến môi trường

| Biến                       | Mặc định                | Ghi chú                                                                                                                                          |
| -------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_API_URL`      | `http://localhost:8080` | URL backend Spring Boot. Được **nhúng lúc build**: đổi giá trị thì phải build lại.                                                               |
| `NEXT_PUBLIC_USE_MOCK_API` | `true`                  | `true`: feature có fake API (hiện là `task`) dùng dữ liệu giả trong bộ nhớ. `false`: gọi backend thật. Nhúng lúc build. Docker mặc định `false`. |

### Docker (output: standalone)

```bash
docker build -t my-app-web --build-arg NEXT_PUBLIC_API_URL=http://localhost:8080 .
# demo không cần backend: thêm --build-arg NEXT_PUBLIC_USE_MOCK_API=true
docker run --rm -p 3000:3000 my-app-web
```

## Thêm feature mới

1. Tạo `src/features/<name>/{domain,application,infrastructure,presentation}`.
2. `domain`: types + quy tắc thuần.
3. `application`: interface repository (port), use case, hook `useXxx`.
4. `infrastructure`: DTO + Zod schema, mapper, repository dùng `httpClient`.
5. `presentation`: component gọi hook.
6. `<name>-feature-provider.tsx` gắn implementation vào port; `index.ts` export public API.
7. Tạo route trong `src/app/<route>/page.tsx` import từ `@/features/<name>`.
8. `pnpm lint`: ESLint sẽ báo nếu import sai tầng.
