# 💗 Website tỏ tình

HTML, CSS và JavaScript thuần. Không cần cài đặt gì.

## 1. Tải source code
Tải `romantic-website.zip` rồi giải nén. Mở `index.html` bằng trình duyệt để xem thử.

## 2. Thay ảnh
Chép ảnh của bạn đè lên `images/photo1.jpg`, `photo2.jpg`, `photo3.jpg`.
- Tên file phải viết thường, đuôi `.jpg` (không phải `.JPG` hay `.HEIC`).
- Nên dùng ảnh vuông khoảng 1000 × 1000 px, dưới 300 KB (nén tại squoosh.app).
- Sửa chú thích trong `js/script.js`, mục `photos`.

## 3. Thay lời nhắn
Mở `js/script.js`, sửa phần `CONFIG` ở đầu file. Giữ nguyên dấu nháy và dấu phẩy.
Tiêu đề từng phần và nút "Mở lá thư" nằm trong `index.html`.

## 4. Thay tên người yêu
Sửa `herName: 'em yêu'` trong `CONFIG`, ví dụ `herName: 'Linh'`.

## Nhạc nền (tùy chọn)
Mặc định là giai điệu hộp nhạc tạo sẵn bằng code. Muốn dùng bài khác: tạo thư mục `audio/`,
chép file vào rồi đặt `musicFile: 'audio/nhac.mp3'`.
Nếu iPhone không có tiếng, hãy tắt chế độ im lặng và tăng âm lượng.

## 5. Đưa lên GitHub
1. Đăng ký hoặc đăng nhập tại github.com.
2. Bấm **New repository**, đặt tên (ví dụ `for-you`), chọn **Public**, bấm **Create repository**.
3. Bấm **uploading an existing file**, kéo **toàn bộ nội dung bên trong** thư mục `romantic-website` vào
   (`index.html` phải nằm ở ngoài cùng), rồi bấm **Commit changes**.

## 6. Bật GitHub Pages
Vào **Settings → Pages**. Ở **Source** chọn **Deploy from a branch**, chọn `main` và `/ (root)`, bấm **Save**.

## 7. Lấy link gửi người yêu
Chờ 1–3 phút rồi tải lại trang **Settings → Pages**. Link có dạng:
`https://ten-tai-khoan.github.io/for-you/`

> **Lưu ý riêng tư:** trang và repository Public thì người khác cũng xem được.
> Đừng đăng ảnh hoặc thông tin bạn không muốn công khai.
