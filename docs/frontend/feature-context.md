# FE Upload CV Feature Context V5

Tên Feature
Upload CV – Demo V1

---

Functional Scope
Feature này chỉ hỗ trợ các chức năng sau:
· Upload file PDF.
· Lưu file vào Storage.
· Lưu metadata vào Database.
· Xem danh sách file.
· Xem chi tiết metadata.
· Download file.
· Xóa file theo thiết kế của Demo V1.
Không được tự ý mở rộng Functional Scope.

---

Business Rules
· Chỉ chấp nhận file PDF.
· Chỉ hỗ trợ upload một file tại một thời điểm.
· Phải kiểm tra định dạng file trước khi upload.
· Phải hiển thị tên file đã chọn trước khi upload.
· File phải được lưu vào Storage.
· Metadata phải được lưu vào Database.
· Metadata và file phải nhất quán.

---

Feature UX
· Hiển thị loading trong quá trình xử lý.
· Thông báo cho người dùng khi thao tác thành công hoặc thất bại.
· Không reload toàn bộ trang sau khi thao tác thành công.
· Giao diện phải cập nhật trạng thái rõ ràng và dễ dự đoán.

---

Out of Scope
Feature này không hỗ trợ:
· Authentication.
· Authorization.
· Search.
· Pagination.
· Drag-and-drop upload.
· Upload nhiều file cùng lúc.
· Upload định dạng ngoài PDF.
· Notification.
· Background Job.
· Message Queue.
· Caching.
· Các tính năng ngoài phạm vi Demo V1.
