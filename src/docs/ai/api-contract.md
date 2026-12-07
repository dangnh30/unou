# Hợp đồng API giữa FE và BE

## Quy ước chung

- Base path: `/api/v1/<resource số nhiều>`. Ví dụ: `POST /api/v1/samples`.
- JSON, field dạng `camelCase`. ID là UUID (kiểu `string` ở FE).
- Tạo mới: `POST` → `201 Created` + header `Location: /api/v1/<resource>/{id}` + body là resource vừa tạo.
- Backend: request/response là `record` trong `be/presentation/.../rest/{request,response}`.
- Frontend: response được validate bằng Zod trong `fe/src/features/<x>/infrastructure/dto`, rồi map sang domain.

## Ví dụ: `POST /api/v1/samples`

Request:

```json
{ "name": "demo" }
```

Response `201`:

```json
{ "id": "3f1c2a7e-8b1d-4a7e-9c55-0a6c1b7d2e10", "name": "demo" }
```

## Endpoint FE đã dùng nhưng BE chưa có

FE đang chạy với fake API (`fe/src/features/task/infrastructure/mock/fake-task-api.ts`). BE cần làm đúng hợp đồng sau trước khi tắt `NEXT_PUBLIC_USE_MOCK_API`:

| Method | Path                        | Body                                   | Response                                                                                                   |
| ------ | --------------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| GET    | `/api/v1/tasks`             | —                                      | `200` `TaskDto[]`                                                                                          |
| POST   | `/api/v1/tasks`             | `{ "title": string, "priority": ... }` | `201` `TaskDto`; `409` nếu trùng tiêu đề (không phân biệt hoa thường), `errors: [{ field: "title", ... }]` |
| PATCH  | `/api/v1/tasks/{id}/status` | `{ "status": ... }`                    | `200` `TaskDto`; `404` nếu không tồn tại                                                                   |
| DELETE | `/api/v1/tasks/{id}`        | —                                      | `204`; `404` nếu không tồn tại                                                                             |

- `priority`: `"LOW"`, `"MEDIUM"` hoặc `"HIGH"`.
- `status`: `"TODO"` hoặc `"DONE"`. Đổi sang `DONE` thì set `completedAt = now`; đổi về `TODO` thì `completedAt = null`.

`TaskDto`: `{ "id": uuid, "title": string, "priority": "LOW"|"MEDIUM"|"HIGH", "status": "TODO"|"DONE", "createdAt": ISO-8601, "completedAt": ISO-8601 | null }`. Tiêu đề: 3–120 ký tự sau khi trim và gộp khoảng trắng.

## Lỗi: RFC 9457 `ProblemDetail`

Content-Type `application/problem+json`, do `GlobalExceptionHandler` (BE) sinh ra:

```json
{
  "type": "about:blank",
  "title": "Validation failed",
  "status": 400,
  "detail": "Request validation failed",
  "instance": "/api/v1/samples",
  "timestamp": "2026-12-07T02:06:24.228Z",
  "errors": [{ "field": "name", "message": "must not be blank" }]
}
```

| Status | Khi nào (BE)                                                                           |
| ------ | -------------------------------------------------------------------------------------- |
| 400    | Bean Validation fail (`errors` có danh sách field)                                     |
| 404    | `ResourceNotFoundException`                                                            |
| 422    | `ApplicationException` khác (vi phạm quy tắc nghiệp vụ)                                |
| 501    | Use case còn `TODO` (`UnsupportedOperationException`); chỉ có trong giai đoạn skeleton |
| 500    | Lỗi không mong đợi (không lộ chi tiết)                                                 |

FE: `httpClient` (`fe/src/shared/lib/http`) chuyển mọi lỗi thành `ApiError { status, title, detail, fieldErrors }`; `status = 0` là lỗi mạng. Form có thể gắn `fieldErrors` vào field tương ứng bằng `form.setError`.

## Checklist khi thêm hoặc sửa endpoint

Làm cả hai phía trong cùng một thay đổi, hoặc nói rõ phía nào chưa làm.

- [ ] BE: request/response record, mapper, controller, `@ExceptionHandler` nếu có loại lỗi mới
- [ ] FE: Zod schema response, type request, mapper, hằng số endpoint trong repository
- [ ] Tên field và kiểu khớp nhau ở hai phía (đặc biệt: nullable, date dạng ISO-8601 string)
- [ ] `./mvnw clean install` (be) và `pnpm lint && pnpm typecheck && pnpm build` (fe) đều xanh

## Lưu ý hiện tại

Backend **chưa bật CORS**. Gọi từ trình duyệt (`localhost:3000` → `localhost:8080`) sẽ bị chặn, cho đến khi có cấu hình CORS hoặc proxy.
