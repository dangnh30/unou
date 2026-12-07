# Unou — Quy tắc chung cho AI coding agent

Monorepo gồm 2 project độc lập:

| Thư mục | Stack | Rule chi tiết |
|---|---|---|
| `be/` | Java 21, Spring Boot 3.5, Maven multi-module, PostgreSQL, JPA, Flyway, Lombok, MapStruct, ArchUnit | `be/AGENTS.md` |
| `fe/` | Next.js 16 (App Router), React 19, TypeScript strict, pnpm, Tailwind 4 + shadcn/ui, TanStack Query, Zod, React Hook Form | `fe/AGENTS.md` |

Khi làm việc trong `be/` hoặc `fe/`, **đọc và tuân theo file `AGENTS.md` của thư mục đó**. File đó ưu tiên hơn file này nếu mâu thuẫn.

## Nguyên tắc chung

- Cả 2 project theo **Clean Architecture**: phụ thuộc chỉ hướng vào trong; domain không biết tầng ngoài. Quy tắc tầng được **kiểm tra tự động** (ArchUnit ở BE, ESLint boundaries ở FE). Không được tắt, nới lỏng hay bỏ qua các kiểm tra này để code "chạy được". Nếu quy tắc chặn một thay đổi hợp lý, dừng lại và hỏi.
- Làm đúng phạm vi được yêu cầu. Không refactor, đổi tên, nâng version thư viện hay "dọn dẹp" ngoài phạm vi khi chưa được hỏi.
- Theo pattern đã có trong code. Feature mẫu `Sample` / `sample` là chuẩn tham chiếu cho cách đặt file và nối các tầng.
- Không commit secret: `.env*` (trừ `.env.example`), mật khẩu, token. Cấu hình nhạy cảm đi qua biến môi trường.
- Không tự `git commit`, `git push` hay `git init` khi chưa được yêu cầu.

## Hợp đồng API giữa FE và BE

- Base path `/api/v1/...`; ID là UUID; lỗi trả về RFC 9457 `ProblemDetail` (FE chuẩn hóa thành `ApiError`).
- Thêm/sửa endpoint: cập nhật **cả hai phía** trong cùng thay đổi, hoặc nói rõ phía nào chưa làm.
- Chi tiết (ví dụ JSON, bảng status, checklist): **đọc `docs/ai/api-contract.md` trước khi đụng vào API**.

## Hướng dẫn chi tiết theo tác vụ

Folder `docs/ai/` chứa hướng dẫn từng bước, chỉ đọc khi làm tác vụ tương ứng (mục lục: `docs/ai/README.md`):

| Tác vụ | File |
|---|---|
| Thêm/sửa endpoint, DTO, xử lý lỗi | `docs/ai/api-contract.md` |
| Thêm feature backend | `docs/ai/be-add-feature.md` |
| Thêm feature frontend | `docs/ai/fe-add-feature.md` |

Quy tắc trong các file `AGENTS.md` luôn được ưu tiên hơn `docs/ai/`.

## Kiểm tra trước khi báo xong

Chạy lệnh tương ứng với phần đã sửa và báo kết quả thật (kể cả khi fail):

| Sửa ở | Lệnh |
|---|---|
| `be/` | `cd be && ./mvnw clean install` (Windows: `mvnw.cmd`) — gồm ArchUnit |
| `fe/` | `cd fe && pnpm lint && pnpm typecheck && pnpm build` |

## Ngôn ngữ

- Code, tên biến, commit message, comment trong code: **tiếng Anh**.
- Trao đổi với người dùng và tài liệu README: **tiếng Việt**.
