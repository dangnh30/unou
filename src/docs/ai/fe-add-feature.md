# Frontend: thêm một feature `<x>`

Code tham chiếu: **`fe/src/features/task`**, template đầy đủ (đọc trước khi bắt đầu; copy rồi đổi tên là cách nhanh nhất).
`fe/src/features/sample` chỉ là khung tối giản, không dùng làm mẫu logic.

```
src/features/task/
├── domain/          task.ts (model, enum const), task-rules.ts (hàm thuần), task-errors.ts, index.ts
├── application/     ports/task-repository.ts
│                    use-cases/list-tasks.ts, create-task.ts, toggle-task.ts, delete-task.ts
│                    hooks/task-keys.ts, task-repository-context.ts
│                    hooks/use-tasks.ts, use-create-task.ts, use-toggle-task.ts, use-delete-task.ts
│                    index.ts
├── infrastructure/  dto/task-dto.ts, mappers/task-mapper.ts
│                    repositories/http-task-repository.ts, repositories/mock-task-repository.ts
│                    mock/fake-task-api.ts, mock/task-fixtures.ts, index.ts
├── presentation/    components/task-board.tsx, task-form.tsx, task-list.tsx, task-item.tsx,
│                    task-filter-bar.tsx, task-summary.tsx
│                    schemas/task-form-schema.ts, task-labels.ts, index.ts
├── task-feature-provider.tsx
└── index.ts
```

## Các bước (từ trong ra ngoài)

1. `domain/`: `x.ts` (interface, hằng số, hàm rule thuần) + `index.ts`. Không import gì ngoài file tương đối trong domain.
2. `application/`
   - `ports/x-repository.ts`: interface, nhận/trả type domain.
   - `use-cases/<action>-x.ts`: hàm thuần nhận `repository` làm tham số đầu.
   - `hooks/x-repository-context.ts`: `createContext` + `useXRepository()` (ném lỗi nếu thiếu provider).
   - `hooks/use-<action>-x.ts`: `useQuery`/`useMutation` gọi use case. Query key tập trung trong `xKeys`.
   - `index.ts`.
3. `infrastructure/`
   - `dto/x-dto.ts`: Zod schema response + type request.
   - `mappers/x-mapper.ts`: DTO ⇄ domain.
   - `repositories/http-x-repository.ts`: implement port, nhận `HttpClient` qua constructor, endpoint là hằng số `/api/v1/...`.
   - `index.ts`.
4. `presentation/`: `components/*.tsx` (chỉ gọi hook application), `schemas/*-form-schema.ts` (Zod cho form, dùng lại hằng số domain), `index.ts`.
5. `x-feature-provider.tsx` (`"use client"`, tạo repository trong `useState`, cấp qua Context) + `index.ts` (chỉ export những gì bên ngoài cần).
6. Route: `src/app/<route>/page.tsx` (Server Component) import từ `@/features/x`, bọc bằng `<XFeatureProvider>`.

## Các pattern trong template `task`

| Pattern                                                                     | Ở đâu                                                        |
| --------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Enum dùng chung type + giá trị (`as const`), dùng lại ở Zod và UI           | `domain/task.ts` (`TASK_PRIORITIES`)                         |
| Rule thuần, bất biến (trả object mới)                                       | `domain/task-rules.ts` (`toggleTaskStatus`, `sortTasks`)     |
| Lỗi nghiệp vụ có `field` để gắn vào form                                    | `domain/task-errors.ts`                                      |
| Use case validate rồi mới gọi repository                                    | `application/use-cases/create-task.ts`                       |
| Query key tập trung                                                         | `application/hooks/task-keys.ts`                             |
| Dữ liệu suy ra (filter, summary) bằng `useMemo` từ 1 query, không fetch lại | `application/hooks/use-tasks.ts`                             |
| Optimistic update + rollback                                                | `application/hooks/use-toggle-task.ts`, `use-delete-task.ts` |
| Map enum/ngày giữa wire format và domain                                    | `infrastructure/mappers/task-mapper.ts`                      |
| Gắn lỗi `TaskValidationError` / `ApiError.fieldErrors` vào field của form   | `presentation/components/task-form.tsx`                      |
| Trạng thái loading / error + retry / empty                                  | `task-board.tsx`, `task-list.tsx`                            |

## Fake API (khi backend chưa có endpoint)

1. `infrastructure/mock/x-fixtures.ts`: dữ liệu mẫu ở **wire format** (giống JSON backend trả về).
2. `infrastructure/mock/fake-x-api.ts`: store trong bộ nhớ, có `delay()`, trả về qua `JSON.parse(JSON.stringify(...))`, ném `ApiError` đúng status mà backend sẽ trả (404, 409…).
3. `infrastructure/repositories/mock-x-repository.ts`: implement **cùng port**, parse bằng **cùng Zod schema** và **cùng mapper** với `HttpXRepository`.
4. Provider: `env.NEXT_PUBLIC_USE_MOCK_API ? new MockXRepository() : new HttpXRepository(httpClient)`.
5. Ghi endpoint dự kiến vào `docs/ai/api-contract.md` để BE làm theo.

Khi BE xong endpoint: đặt `NEXT_PUBLIC_USE_MOCK_API=false` và kiểm tra. Không cần sửa tầng nào khác.

## Kiểm tra

```bash
cd fe && pnpm lint && pnpm typecheck && pnpm build
```

Lỗi hay gặp:

| Triệu chứng                                                   | Nguyên nhân / cách sửa                                                    |
| ------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `boundaries/dependencies`: `app must not import feature-…`    | Import sâu vào feature; đổi thành `@/features/x` và export qua `index.ts` |
| `feature-presentation must not import feature-infrastructure` | Component dùng repository trực tiếp; đi qua hook ở application            |
| `no-restricted-imports` trong `domain/`                       | Domain import thư viện/React; chuyển logic đó lên application             |
| `no-restricted-globals: fetch`                                | Gọi `fetch` ngoài `shared/lib/http`; dùng repository + `httpClient`       |
| `boundaries/no-unknown-files`                                 | File nằm ngoài các tầng đã khai báo trong `eslint.config.mjs`             |
| `useXRepository must be used inside <XFeatureProvider>`       | Page quên bọc provider                                                    |

Endpoint mới: cập nhật cả BE theo [`api-contract.md`](api-contract.md).
