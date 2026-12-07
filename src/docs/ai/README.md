# docs/ai — Hướng dẫn chi tiết cho AI coding agent

Folder này chứa **hướng dẫn theo tác vụ**, chỉ đọc khi cần. Các quy tắc **bắt buộc** (luôn được nạp) nằm trong:

- `src/AGENTS.md`: quy tắc chung
- `src/be/AGENTS.md`: backend
- `src/fe/AGENTS.md`: frontend

Nếu hướng dẫn ở đây mâu thuẫn với `AGENTS.md`, **`AGENTS.md` thắng**.

| Khi nào                                              | Đọc file                                 |
| ---------------------------------------------------- | ---------------------------------------- |
| Thêm hoặc sửa endpoint, DTO, xử lý lỗi giữa FE và BE | [`api-contract.md`](api-contract.md)     |
| Thêm feature mới ở backend                           | [`be-add-feature.md`](be-add-feature.md) |
| Thêm feature mới ở frontend                          | [`fe-add-feature.md`](fe-add-feature.md) |

Code tham chiếu: BE là feature `Sample`; FE là feature **`task`** (template đầy đủ, có fake API). `sample` ở FE chỉ là khung tối giản.

## Thêm hướng dẫn mới

1. Tạo `docs/ai/<chu-de>.md`, viết theo dạng các bước làm được ngay, có đường dẫn file thật.
2. Thêm 1 dòng vào bảng trên.
3. Thêm 1 dòng "khi … thì đọc `docs/ai/<chu-de>.md`" vào `AGENTS.md` liên quan (Codex chỉ biết file này qua `AGENTS.md`).
