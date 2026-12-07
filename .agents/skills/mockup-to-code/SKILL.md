---
name: mockup-to-code
description: Chuyển mockup, wireframe, ảnh chụp, frame Figma hoặc Claude Artifact thành màn hình hay component Next.js trong Unou. Dùng khi người dùng yêu cầu hiện thực thiết kế thành code frontend hoặc cập nhật giao diện theo thiết kế.
---

# Chuyển mockup thành code trong Unou

1. Đọc `src/AGENTS.md` và `src/fe/AGENTS.md` từ gốc Git, rồi xác định màn hình hoặc component đích từ yêu cầu và các route hiện có. Với ảnh hoặc file đính kèm, xem trực tiếp. Với Figma, đọc đúng frame bằng công cụ đã kết nối nếu có. Với prototype tương tác như Claude Artifact, mở bản chạy trong trình duyệt và đi qua các màn hình liên quan. Nếu thiếu quyền xem thiết kế, dùng ảnh xuất PNG/JPG khi có. Chỉ hỏi khi thiếu thiết kế có thể xem hoặc có nhiều đích hợp lý mà lựa chọn sẽ làm thay đổi phạm vi triển khai.
2. Xác định bố cục, nội dung, token, thành phần lặp, tài nguyên và các trạng thái có trong thiết kế. Tận dụng breakpoint từ các frame nếu có. Nếu chỉ có một kích thước, chọn cách co giãn theo bố cục và ghi rõ giả định khi bàn giao.
3. Sửa code trực tiếp trong `src/fe`. So khớp các thành phần thiết kế với `src/fe/src/shared/ui/index.ts` và token trong `src/fe/src/app/globals.css`. Đặt UI riêng của feature trong `features/<feature>/presentation`, export qua `features/<feature>/index.ts` khi route cần dùng và giữ `app/**/page.tsx` mỏng. Lưu các asset dùng qua URL trong `src/fe/public/` theo phạm vi màn hình.
4. Với việc đổi giao diện hiện có, giữ hành vi và các kết nối dữ liệu đang chạy. Khi yêu cầu có nghiệp vụ mới, làm theo `src/docs/ai/fe-add-feature.md` và feature `src/fe/src/features/task`. Nếu cần dữ liệu mô phỏng vì endpoint chưa có, nối qua repository mock và provider như `task`. Dùng hợp đồng trong `src/docs/ai/api-contract.md` khi thay đổi phần tích hợp API. Các hành vi nghiệp vụ chưa được mô tả cần được xác định từ code hiện có hoặc từ yêu cầu.
5. Chạy `pnpm lint`, `pnpm typecheck` và `pnpm build` trong `src/fe`. Mở route đã sửa và đối chiếu với mockup ở các kích thước có trong thiết kế, kiểm tra thêm desktop và mobile khi thiết kế chỉ có một kích thước. Thử điều hướng bàn phím và tương tác thuộc phạm vi thay đổi. Bàn giao route, kết quả từng kiểm tra và các giả định hoặc phần chưa xác minh.
