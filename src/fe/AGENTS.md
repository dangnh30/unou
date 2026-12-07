<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- Project rules below are maintained by the team (outside the Next.js managed blocks). -->

# Frontend (fe/) — Quy tắc cho AI coding agent

> Quy tắc chung của monorepo (hợp đồng API FE↔BE, lệnh kiểm tra, ngôn ngữ) nằm ở `../AGENTS.md`. Nếu file đó chưa có trong ngữ cảnh, hãy đọc nó trước.

Next.js 16 (App Router, Turbopack, `cacheComponents`) · React 19 · TypeScript strict · pnpm · Tailwind CSS 4 + shadcn/ui · TanStack Query · Zod 4 · React Hook Form.
Feature tham chiếu: **`src/features/task`** (template đầy đủ: logic, TanStack Query, form, fake API). `src/features/sample` chỉ là khung tối giản.

## Lệnh

```bash
pnpm dev             # http://localhost:3000
pnpm lint            # ESLint, gồm kiểm tra kiến trúc (eslint-plugin-boundaries)
pnpm typecheck       # next typegen && tsc --noEmit
pnpm build
pnpm format          # Prettier (+ sắp xếp class Tailwind)
```

Chỉ dùng **pnpm** (không npm/yarn). Thêm package: `pnpm add <pkg>` / `pnpm add -D <pkg>`.
Thêm component shadcn: `pnpm dlx shadcn@latest add <name>` (tự sinh vào `src/shared/ui`, xem `components.json`).

## Cấu trúc `src/`

| Thư mục                                 | Vai trò                                                                                       | Được import                                                     |
| --------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `app/`                                  | Chỉ routing: `page`, `layout`, `loading`, `error`, `not-found`. Page mỏng, chỉ ghép component | `@/features/<x>` (index), `@/shared`, `@/providers`, `@/config` |
| `features/<x>/domain/`                  | Type + quy tắc nghiệp vụ thuần TS                                                             | chỉ import tương đối trong chính domain                         |
| `features/<x>/application/`             | Port (interface repository), use case (hàm thuần), hooks TanStack Query                       | domain, shared                                                  |
| `features/<x>/infrastructure/`          | Repository gọi API, DTO + Zod schema, mapper DTO ⇄ domain                                     | application, domain, shared, config                             |
| `features/<x>/presentation/`            | Component UI, form (RHF + Zod)                                                                | application (hooks), domain (types), shared                     |
| `features/<x>/<x>-feature-provider.tsx` | Composition root: gắn implementation vào port qua Context                                     | mọi tầng của chính feature                                      |
| `features/<x>/index.ts`                 | **Public API** của feature                                                                    | —                                                               |
| `shared/`                               | `ui/` (shadcn), `lib/http/` (http client), `lib/utils/`, `hooks/`, `types/`, `constants/`     | shared, config                                                  |
| `config/env.ts`                         | Đọc + validate env bằng Zod                                                                   | —                                                               |
| `providers/`                            | Provider toàn cục, gắn trong `app/layout.tsx`                                                 | shared, config                                                  |

ESLint (`eslint.config.mjs`) chặn import sai tầng. **Không tắt rule bằng `eslint-disable`, không sửa `eslint.config.mjs` để lách lỗi**; sửa code cho đúng tầng. File mới trong `src/` phải thuộc một tầng đã khai báo (`boundaries/no-unknown-files`).

## Quy tắc bắt buộc

- Bên ngoài feature chỉ import `@/features/<x>` (file `index.ts`). Cấm `@/features/<x>/application/...` hay đường dẫn sâu khác.
- Trong cùng feature dùng import tương đối (`../../domain`).
- **Không gọi `fetch` trực tiếp** ngoài `src/shared/lib/http`. Mọi API call: component → hook (application) → use case → port → repository (infrastructure) → `httpClient`.
- `domain/` không import React, Next, Zod hay bất kỳ package nào.
- Response API luôn được validate bằng Zod schema trong `infrastructure/dto` (`httpClient.post(path, body, { schema })`), sau đó map sang domain bằng mapper. Không để DTO lọt ra ngoài infrastructure.
- Lỗi API là `ApiError` (`status`, `title`, `detail`, `fieldErrors`). Không tự parse response lỗi ở nơi khác.
- Endpoint BE có tiền tố `/api/v1`. Đặt đường dẫn trong hằng số ở repository.

## Server / Client Component

- Mặc định là **Server Component**. Chỉ thêm `"use client"` khi file dùng state, effect, context, event handler hoặc hook của thư viện client (TanStack Query, RHF).
- Đặt `"use client"` ở component lá nhỏ nhất có thể; page trong `app/` nên giữ là Server Component.
- Không đưa class instance hay function từ Server sang Client Component qua props.
- Dự án bật `cacheComponents`: dữ liệu động/không cache phải nằm trong `<Suspense>`. Đọc `node_modules/next/dist/docs/` trước khi dùng API Next mà bạn không chắc (xem khối ở đầu file).

## Thêm một feature `<x>`

**Trước khi thêm feature mới, đọc `../docs/ai/fe-add-feature.md`** (cấu trúc file, các bước, lỗi ESLint hay gặp). Tóm tắt bắt buộc:

- Đủ 4 tầng `domain/ application/ infrastructure/ presentation/` + `x-feature-provider.tsx` + `index.ts`, theo mẫu `src/features/task`.
- Backend chưa có endpoint: làm fake API trong `infrastructure/mock/` + `MockXRepository` (cùng schema, mapper với `HttpXRepository`), chọn qua `NEXT_PUBLIC_USE_MOCK_API` trong feature provider.
- Page trong `src/app` chỉ import `@/features/x` và bọc bằng `<XFeatureProvider>`.

## Quy ước code

- TypeScript strict, có `noUncheckedIndexedAccess`. Cấm `any`; dùng `unknown` + Zod khi dữ liệu chưa rõ kiểu.
- Tên file `kebab-case`; component `PascalCase`; hook `useXxx`.
- Form: React Hook Form + `zodResolver`; schema form đặt ở `presentation/schemas`, dùng lại hằng số từ domain.
- UI: dùng component trong `@/shared/ui`; ghép class bằng `cn()`; chỉ dùng Tailwind (không CSS module/inline style trừ khi bắt buộc).
- Fake API chỉ được dùng qua repository (infrastructure). Component/hook không được import dữ liệu mock trực tiếp.
- Biến môi trường mới: thêm vào schema `src/config/env.ts` và `.env.example`. Biến dùng ở client phải có tiền tố `NEXT_PUBLIC_` và đọc bằng `process.env.NEXT_PUBLIC_XXX` nguyên văn.
- Không sửa tay file sinh tự động: `next-env.d.ts`, `pnpm-lock.yaml`. Component trong `shared/ui` do shadcn sinh: được chỉnh, nhưng giữ API.
