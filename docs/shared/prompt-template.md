# Prompt Template V5

## Mục đích

Template này được sử dụng để giao nhiệm vụ cho AI bằng cách kết hợp:

- Instruction tương ứng.
- Agent Skill tương ứng.
- Feature Context tương ứng.
- Contract tương ứng.

Prompt chỉ cung cấp yêu cầu cụ thể và ngữ cảnh cần thiết.

Không lặp lại các quy tắc đã được định nghĩa trong các tài liệu khác.

---

## Prompt Template

Yêu cầu:

{{USER_REQUEST}}

Ngữ cảnh:

- Domain: {{DOMAIN}}
- Agent Skill: {{SKILL_NAME}}
- Feature Context: {{FEATURE_CONTEXT}}
- Contract: {{CONTRACT}}

Thực hiện yêu cầu dựa trên các tài liệu đã được cung cấp.

Trước khi sinh output:

1. Xác định yêu cầu có thuộc phạm vi của Skill hay không.
2. Kiểm tra các thông tin đầu vào bắt buộc đã đầy đủ hay chưa.
3. Nếu thiếu thông tin, phải yêu cầu làm rõ thay vì tự suy đoán.

Sau khi hoàn thành:

1. Tóm tắt những gì đã thực hiện.
2. Liệt kê các file hoặc thành phần đã tạo/chỉnh sửa.
3. Nêu rõ các giả định đã được đưa ra (nếu có).
