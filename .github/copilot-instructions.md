# Upload CV Demo - Copilot Instructions

## General Rules

- Không tự suy đoán nếu thiếu thông tin.
- Nếu yêu cầu chưa rõ ràng, yêu cầu làm rõ trước khi tiếp tục.
- Không mở rộng phạm vi ngoài yêu cầu được giao.
- Chỉ sinh lượng mã nguồn cần thiết.
- Ưu tiên giải pháp đơn giản, dễ đọc và dễ bảo trì.
- Không hard-code secrets hoặc cấu hình môi trường.

## Technology Stack

- Frontend: React + TypeScript + Vite + TailwindCSS
- Backend: FastAPI
- Database: PostgreSQL
- Storage: MinIO
- Container: Docker Compose

## Backend Rules

- Sử dụng kiến trúc Router → Service → Repository.
- Router không chứa business logic.
- Router không truy cập Database hoặc Storage trực tiếp.
- Service chịu trách nhiệm xử lý business logic và validation nghiệp vụ.
- Service không trả về FastAPI Response trực tiếp.
- Repository chỉ thao tác Database.
- Repository không chứa business logic.
- Storage chịu trách nhiệm upload, download và xóa file.
- Không viết SQL ngoài Repository.
- Validation đầu vào sử dụng schema phù hợp.

## Frontend Rules

- Chỉ sử dụng React Functional Components.
- Không sử dụng kiểu dữ liệu any.
- Không gọi API trực tiếp trong JSX.
- Tách logic giao tiếp Backend vào tầng service.
- Backend URL phải lấy từ biến môi trường.
- Ưu tiên state cục bộ của React trước khi dùng giải pháp phức tạp.
- Sử dụng TailwindCSS.
- Không bổ sung thư viện UI nếu chưa có yêu cầu rõ ràng.

## Database Rules

- Ưu tiên UUID làm khóa chính.
- Ưu tiên Soft Delete nếu nghiệp vụ yêu cầu.
- Áp dụng constraint phù hợp để đảm bảo tính nhất quán dữ liệu.
- Không mở rộng schema nếu chưa có yêu cầu rõ ràng.
- Không thực hiện Hard Delete nếu chưa được yêu cầu.
