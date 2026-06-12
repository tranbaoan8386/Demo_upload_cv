---
name: add-upload-api
description: Sử dụng khi cần triển khai hoặc chỉnh sửa chức năng Upload PDF của Backend trong Upload CV Demo V1.
---

---

# Khi nào sử dụng

Sử dụng Skill này khi yêu cầu bao gồm một hoặc nhiều nội dung sau:

- Triển khai API Upload PDF.
- Cho phép nhận file PDF từ client.
- Gửi file vào hệ thống lưu trữ.
- Lưu metadata của file.
- Bổ sung hoặc chỉnh sửa chức năng Upload API hiện có.

# Khi nào KHÔNG sử dụng

Không sử dụng Skill này nếu:

- Yêu cầu không thuộc phạm vi Upload PDF.
- Liên quan đến Authentication hoặc Authorization.
- Liên quan đến Search hoặc Pagination.
- Thuộc các chức năng nằm ngoài phạm vi Upload CV Demo V1.

# Thông tin đầu vào bắt buộc

Trước khi thực hiện Skill, cần có:

- API Contract của chức năng Upload.
- Endpoint cần triển khai hoặc chỉnh sửa.
- Feature Context hiện hành.

Nếu thiếu thông tin:

- Không tự suy đoán.
- Yêu cầu làm rõ trước khi tiếp tục.

# Cách thực hiện

1. Xác định yêu cầu có thuộc phạm vi của Skill hay không.
2. Đọc Feature Context và API Contract liên quan.
3. Xác định những file thực sự cần tạo hoặc chỉnh sửa.
4. Ưu tiên tận dụng cấu trúc hiện có của dự án.
5. Chỉ triển khai đúng phạm vi được yêu cầu.
6. Sau khi hoàn thành, đối chiếu với Validation Checklist tương ứng.

# Tài liệu tham khảo

- docs/backend/feature-context.md
- docs/backend/validation-checklist.md
- docs/backend/api-contract.md
