# Human Review Guideline V5

## Mục tiêu

Tài liệu này định nghĩa các nguyên tắc review chung khi sử dụng AI để hỗ trợ phát triển phần mềm.

AI là công cụ hỗ trợ, không phải nguồn sự thật cuối cùng.

Mọi output được tạo ra bởi AI phải được con người xem xét trước khi được chấp nhận hoặc đưa vào sử dụng.

---

## Nguyên tắc chung

- AI không thay thế trách nhiệm chuyên môn của con người.
- Không chấp nhận output chỉ vì AI tạo ra.
- Nếu không hiểu output, phải yêu cầu AI giải thích hoặc làm rõ.
- Không sử dụng output chưa được review trong môi trường thực tế.
- Mọi quyết định cuối cùng thuộc về con người.

---

## Quy trình review

### Bước 1: Đọc output

- Đọc toàn bộ output do AI sinh ra.
- Xác định mục tiêu mà output đang cố gắng giải quyết.

### Bước 2: Thực hiện Validation Checklist

- Sử dụng Validation Checklist tương ứng với domain:
  - Frontend
  - Backend
  - Database

- Kiểm tra đầy đủ tất cả tiêu chí trước khi đưa ra quyết định.

### Bước 3: Đánh giá

Nếu phát hiện vấn đề:

- Yêu cầu AI sinh lại.
- Yêu cầu AI giải thích.
- Yêu cầu làm rõ yêu cầu ban đầu.

Nếu không phát hiện vấn đề:

- Chấp nhận output.

---

## Các quyết định review

Chỉ được đưa ra một trong các quyết định sau:

- Chấp nhận.
- Chấp nhận sau khi chỉnh sửa.
- Yêu cầu AI sinh lại.
- Yêu cầu làm rõ yêu cầu.

---

## Quyền quyết định cuối cùng

Chỉ con người mới có quyền:

- Chấp nhận output.
- Từ chối output.
- Phê duyệt việc triển khai.
- Đưa output vào môi trường sử dụng thực tế.
