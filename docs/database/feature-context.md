# Upload CV Feature Context V5

Tên Feature
Upload CV – Demo V1

---

Functional Scope
Feature này chỉ hỗ trợ các chức năng sau:
• Upload file PDF.
• Lưu metadata của file.
• Xem danh sách file.
• Xem chi tiết metadata.
• Download file.
• Xóa file theo thiết kế của Demo V1.
Không được tự ý mở rộng Functional Scope.

---

Business Rules
Quy tắc thiết kế dữ liệu
• Chỉ lưu trữ metadata thực sự cần thiết để hỗ trợ Functional Scope.
• Không tự ý bổ sung bảng hoặc cột ngoài phạm vi yêu cầu.
• Mỗi thành phần dữ liệu phải có mục đích sử dụng rõ ràng.
Quy tắc Metadata
Schema phải hỗ trợ tối thiểu các trường sau:
• id
• filename
• object_key
• bucket_name
• file_size
• content_type
• status
• created_at
• deleted_at
Không được bỏ thiếu các trường trên nếu chưa có thay đổi chính thức của Feature.

---

Database Rules
Quy tắc bảng dữ liệu
• Chỉ sử dụng một bảng duy nhất: files.
• Không tự ý tách thành nhiều bảng nếu không có yêu cầu nghiệp vụ rõ ràng.
Quy tắc định danh
• id phải là định danh duy nhất.
• Ưu tiên sử dụng UUID làm khóa chính.
• Không sử dụng Auto Increment nếu không có lý do rõ ràng.
Quy tắc xóa dữ liệu
Feature phải hỗ trợ Soft Delete.
Yêu cầu tối thiểu:
• status
• deleted_at
Không thiết kế Hard Delete trong phạm vi Demo V1.

---

Data Integrity Rules
• Các trường bắt buộc phải được khai báo rõ ràng.
• Metadata phải đảm bảo tính nhất quán.
• Các constraint cần thiết phải được áp dụng để bảo vệ dữ liệu.
• Không cho phép lưu trữ dữ liệu vi phạm quy tắc nghiệp vụ đã được xác định.

---

Out of Scope
Feature này không hỗ trợ:
• Authentication.
• Authorization.
• Audit Log.
• Versioning phức tạp.
• Multi-tenancy.
• Search Engine.
• Full Text Search.
• Event Sourcing.
• File Tags.
• User Management.
• Các bảng ngoài phạm vi Demo V1.
