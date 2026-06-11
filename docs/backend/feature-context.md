# Upload CV Feature Context V5

Tên Feature
Upload CV – Demo V1

---

Functional Scope
Feature này chỉ hỗ trợ các chức năng sau:
Upload file PDF.
Lưu file vào Storage.
Lưu metadata vào Database.
Xem danh sách file.
Xem chi tiết metadata.
Download file.
Xóa file theo thiết kế của Demo V1.
Không được tự ý mở rộng Functional Scope.

---

Business Rules
Quy tắc Upload
Chỉ chấp nhận file PDF.
Chỉ hỗ trợ upload một file tại một thời điểm.
File phải được kiểm tra tính hợp lệ trước khi xử lý.
Không tiếp tục xử lý nếu dữ liệu đầu vào không hợp lệ.
Quy tắc lưu trữ
File phải được lưu vào Storage.
Metadata phải được lưu vào Database.
Metadata phải phản ánh chính xác trạng thái của file đã lưu.
Dữ liệu giữa Storage và Database phải nhất quán.

---

Business Workflow
Luồng xử lý chuẩn của Feature:
Client Request
↓
Router nhận request
↓
Service thực hiện validation nghiệp vụ
↓
Storage upload file
↓
Repository lưu metadata
↓
Trả response thành công

---

Compensation Rules
Nếu upload lên Storage thất bại:
Dừng xử lý ngay lập tức.
Không lưu metadata vào Database.
Trả response lỗi phù hợp.
Nếu lưu Database thất bại sau khi Storage đã upload thành công:
Xóa file vừa được upload khỏi Storage.
Không để lại dữ liệu không nhất quán.
Trả response lỗi phù hợp.

---

API Behavior
Trả response thành công khi toàn bộ quy trình hoàn tất.
Trả response lỗi phù hợp khi xử lý thất bại.
Không để lộ thông tin nhạy cảm cho client.
Không trả stack trace cho client.
Giữ hành vi xử lý lỗi nhất quán trong toàn bộ Feature.

---

Out of Scope
Feature này không hỗ trợ:
Authentication.
Authorization.
Search.
Pagination.
Upload nhiều file cùng lúc.
Upload định dạng ngoài PDF.
Background Job.
Message Queue.
Notification.
Audit Log.
Versioning phức tạp.
Các tính năng ngoài phạm vi Demo V1.
