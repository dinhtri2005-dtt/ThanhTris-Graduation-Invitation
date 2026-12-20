# Lưu phản hồi RSVP vào Google Sheets và xem báo cáo

Làm một lần, mất khoảng 10 phút. Không cần trả phí.

## Bước 1: Tạo Google Sheet
Vào sheets.google.com, tạo bảng tính mới, đặt tên "Graduation RSVP".

## Bước 2: Dán code
1. Trong Sheet, chọn **Extensions → Apps Script**.
2. Xóa code mẫu, dán toàn bộ nội dung file `Code.gs`.
3. Đổi `CHANGE-THIS-PASSWORD` thành mật khẩu của bạn (dùng chữ và số, không dấu cách). Bấm **Save**.

## Bước 3: Triển khai (Deploy)
1. Bấm **Deploy → New deployment**, bấm biểu tượng bánh răng và chọn **Web app**.
2. **Execute as:** Me. **Who has access:** Anyone.
3. Bấm **Deploy**, cấp quyền khi Google hỏi (Advanced → Go to project → Allow).
4. Copy **Web app URL** (dạng `https://script.google.com/macros/s/.../exec`).

## Bước 4: Nối vào trang web
1. Mở `script.js` trong bộ file trang web, dán URL vào `const RSVP_ENDPOINT = "...";`.
2. Upload `script.js` lên GitHub, đợi 1–2 phút rồi bấm Ctrl+Shift+R.

## Bước 5: Thử nghiệm và xem báo cáo
- Gửi thử một RSVP trên trang. Một dòng mới sẽ xuất hiện trong tab **RSVP** của Google Sheet.
- **Trang báo cáo:** mở `URL_CỦA_BẠN?key=MẬT_KHẨU` (ví dụ `https://script.google.com/macros/s/.../exec?key=abc123`). Trang cho thấy tổng số phản hồi, số người tham dự, số người từ chối và danh sách kèm lời nhắn. Hãy lưu link này vào điện thoại và không chia sẻ cho ai.
- **Google Sheet** cũng là báo cáo đầy đủ: bạn có thể lọc, sắp xếp, thêm biểu đồ hoặc tải về Excel.
- Xóa dòng thử nghiệm trước khi gửi thiệp đi.

## Lưu ý
- Nếu sau này sửa `Code.gs`, phải vào **Deploy → Manage deployments → Edit → New version → Deploy** thì thay đổi mới có hiệu lực. URL không đổi.
- Số liệu đếm theo số phản hồi (mỗi lượt gửi là một dòng), không đếm người đi kèm. Nếu khách gửi hai lần thì sẽ có hai dòng, bạn có thể xóa dòng thừa trong Sheet.
- Nếu `RSVP_ENDPOINT` để trống hoặc gửi lỗi, trang tự quay về cách cũ là mở ứng dụng email của khách.
- Không đưa `Code.gs` lên GitHub vì nó chứa mật khẩu báo cáo của bạn.
