# FE Agent Skill V5

Tên Skill
Add Upload PDF UI

---

Mô tả
Sử dụng Skill này khi cần triển khai giao diện cho phép người dùng upload một file PDF lên Backend.
Skill này chịu trách nhiệm thực hiện toàn bộ luồng Upload PDF từ phía Frontend theo yêu cầu của tính năng được giao.

---

Khi nào sử dụng Skill này
Sử dụng Skill này khi yêu cầu bao gồm một hoặc nhiều nội dung sau:
· Xây dựng giao diện Upload PDF.
· Triển khai giao diện Upload PDF.
· Cho phép người dùng chọn file PDF từ máy tính.
· Gửi file PDF lên Backend.
· Bổ sung hoặc chỉnh sửa chức năng Upload PDF hiện có.

---

Khi nào không sử dụng Skill này
Không sử dụng Skill này nếu yêu cầu không thuộc phạm vi Upload PDF được mô tả trong Skill.
Ví dụ:
· Yêu cầu triển khai các chức năng không liên quan đến việc upload một file PDF.
· Yêu cầu thực hiện những công việc vượt ra ngoài capability của Skill hiện tại.
· Yêu cầu có phạm vi khác với mô tả và mục tiêu của Skill.

---

Đầu vào bắt buộc
Trước khi thực hiện Skill, phải có đầy đủ các thông tin sau:
· API Contract của chức năng Upload.
· Endpoint Backend cần sử dụng.
· Định dạng Request và Response của API Upload.
Nếu thiếu bất kỳ thông tin nào ở trên, phải yêu cầu làm rõ thay vì tự suy đoán.

---

Quy trình thực hiện
Bước 1: Phân tích yêu cầu
· Xác định yêu cầu có thuộc phạm vi của Skill hay không.
· Xác định các thông tin đầu vào đã đầy đủ hay chưa.
· Làm rõ các thông tin còn thiếu trước khi triển khai.
Bước 2: Lập kế hoạch triển khai
Trước khi sinh code:
· Liệt kê danh sách file dự kiến sẽ tạo hoặc chỉnh sửa.
· Giải thích ngắn gọn trách nhiệm của từng file.
· Chỉ đề xuất những file thực sự cần thiết.
Bước 3: Triển khai
· Sinh đầy đủ source code cho các file đã đề xuất.
· Chỉ triển khai các chức năng thuộc phạm vi của Skill.
· Nếu cần tạo thêm file hỗ trợ, phải giải thích lý do.
Bước 4: Tổng kết
Sau khi hoàn thành:
· Tóm tắt những gì đã được triển khai.
· Liệt kê các file đã tạo hoặc chỉnh sửa.
· Nêu rõ các giả định đã được đưa ra (nếu có).

---

Kết quả mong đợi
Các thành phần được tạo ra có thể bao gồm:
· UploadPage.tsx
· FileUpload.tsx
· uploadService.ts
· types/upload.ts
Danh sách này có thể thay đổi tùy theo cấu trúc dự án thực tế, nhưng mọi file bổ sung đều phải có lý do rõ ràng.

---

Tài liệu tham khảo
Khi thực hiện Skill này, phải sử dụng các tài liệu sau:
· FE Instruction V5
· API Contract hiện hành
