# DB Agent Skill V5

Tên Skill
Design File Metadata Schema

---

Mô tả
Sử dụng Skill này khi cần thiết kế Database Schema phục vụ việc lưu trữ metadata của file.
Skill này chịu trách nhiệm thiết kế schema đáp ứng yêu cầu nghiệp vụ được cung cấp mà không tự ý mở rộng phạm vi.

---

Khi nào sử dụng Skill này
Sử dụng Skill này khi yêu cầu bao gồm một hoặc nhiều nội dung sau:
• Thiết kế Database Schema cho chức năng lưu metadata của file.
• Thiết kế bảng phục vụ Upload CV.
• Thiết kế mới schema lưu trữ metadata.
• Điều chỉnh hoặc mở rộng schema metadata hiện có.
• Đánh giá và cải thiện thiết kế schema metadata.

---

Khi nào không sử dụng Skill này
Không sử dụng Skill này nếu yêu cầu không thuộc phạm vi thiết kế metadata của file.
Ví dụ:
• Yêu cầu triển khai Backend API.
• Yêu cầu xây dựng Frontend.
• Yêu cầu thiết kế cơ sở dữ liệu không liên quan đến metadata file.
• Yêu cầu thực hiện những công việc vượt ra ngoài capability của Skill hiện tại.

---

Đầu vào bắt buộc
Trước khi thực hiện Skill, phải có đầy đủ các thông tin sau:
• Feature Context hiện hành.
• Database Contract hoặc yêu cầu dữ liệu cần lưu trữ.
• Các quy tắc nghiệp vụ liên quan đến dữ liệu.
Nếu thiếu bất kỳ thông tin nào ở trên, phải yêu cầu làm rõ thay vì tự suy đoán.

---

Quy trình thực hiện
Bước 1: Phân tích yêu cầu
• Xác định yêu cầu có thuộc phạm vi của Skill hay không.
• Xác định các thông tin đầu vào đã đầy đủ hay chưa.
• Làm rõ các thông tin còn thiếu trước khi thiết kế.

---

Bước 2: Lập kế hoạch thiết kế
Trước khi sinh thiết kế:
• Liệt kê danh sách bảng dự kiến sẽ tạo hoặc chỉnh sửa.
• Giải thích ngắn gọn trách nhiệm của từng bảng.
• Chỉ đề xuất những bảng thực sự cần thiết.

---

Bước 3: Thiết kế
• Sinh đầy đủ thiết kế cho các bảng đã đề xuất.
• Chỉ thiết kế những thành phần thuộc phạm vi của Skill.
• Nếu cần bổ sung bảng hoặc thành phần hỗ trợ, phải giải thích lý do.

---

Bước 4: Tổng kết
Sau khi hoàn thành:
• Tóm tắt những gì đã được thiết kế.
• Liệt kê các bảng đã tạo hoặc chỉnh sửa.
• Nêu rõ các giả định đã được đưa ra (nếu có).

---

Kết quả mong đợi
Output có thể bao gồm:
• SQL CREATE TABLE.
• Giải thích ý nghĩa của từng bảng.
• Giải thích ý nghĩa của từng cột.
• Giải thích lý do lựa chọn kiểu dữ liệu.
• Giải thích các constraint quan trọng.
Danh sách này có thể thay đổi tùy theo yêu cầu thực tế, nhưng mọi thành phần bổ sung đều phải có lý do rõ ràng.

---

Tài liệu tham khảo
Khi thực hiện Skill này, phải sử dụng các tài liệu sau:
• DB Instruction V5
• Feature Context hiện hành
• Database Contract hiện hành
