# AGENTS.md

## Dự án

Upload CV Demo V1

Dự án này sử dụng quy trình AI Engineering Workflow V5.

---

## Quy trình làm việc

Instruction
↓
Agent Skill
↓
Feature Context
↓
Lập kế hoạch triển khai
↓
Sinh output
↓
Validation Checklist
↓
Human Review
↓
Chấp nhận hoặc từ chối

Con người là người quyết định cuối cùng.

---

## Xác định phạm vi công việc

Trước khi thực hiện bất kỳ nhiệm vụ nào, hãy xác định nhiệm vụ thuộc domain nào:

- Frontend
- Backend
- Database

Chỉ sử dụng tài liệu của domain tương ứng.

---

## Frontend

Đọc các tài liệu sau:

- docs/frontend/instruction.md
- docs/frontend/agent-skill.md
- docs/frontend/feature-context.md
- docs/frontend/validation-checklist.md

Tài liệu dùng chung:

- docs/shared/human-review-guideline.md
- docs/shared/prompt-template.md

---

## Backend

Đọc các tài liệu sau:

- docs/backend/instruction.md
- docs/backend/agent-skill.md
- docs/backend/feature-context.md
- docs/backend/validation-checklist.md

Tài liệu dùng chung:

- docs/shared/human-review-guideline.md
- docs/shared/prompt-template.md

---

## Database

Đọc các tài liệu sau:

- docs/database/instruction.md
- docs/database/agent-skill.md
- docs/database/feature-context.md
- docs/database/validation-checklist.md

Tài liệu dùng chung:

- docs/shared/human-review-guideline.md
- docs/shared/prompt-template.md

---

## Database Implementation

Các artifact triển khai Database hiện tại nằm tại:

backend/db/init/

Lưu ý:

- "db" là viết tắt của "database".
- Các file SQL trong thư mục này là artifact đã được kiểm chứng.
- Tài liệu trong docs/database là nguồn sự thật của workflow.

---

## Nguyên tắc bắt buộc

Luôn luôn:

- Tuân thủ Instruction tương ứng.
- Chỉ làm trong phạm vi của Agent Skill.
- Tuân thủ Feature Context.
- Thực hiện Validation Checklist trước khi hoàn thành.
- Yêu cầu Human Review trước khi chấp nhận output.
- Hỏi lại nếu thiếu thông tin cần thiết.

Không được:

- Tự ý mở rộng phạm vi.
- Bỏ qua bước Validation.
- Bỏ qua Human Review.
- Tự suy đoán khi thiếu yêu cầu.
- Tự ý thay đổi Technology Stack đã được phê duyệt.

---

## Nguồn sự thật

Tài liệu:

docs/

Artifact triển khai:

- backend/
- frontend/
- backend/db/init/

Nếu phát hiện mâu thuẫn giữa tài liệu và implementation, phải yêu cầu làm rõ thay vì tự suy đoán.
 