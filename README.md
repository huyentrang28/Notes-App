# NOTES-APP

Ứng dụng ghi chú đơn giản, hỗ trợ hoạt động offline (PWA) và lưu trữ dữ liệu trên trình duyệt.

## Tính năng
- Tạo, sửa, xoá ghi chú
- Lưu trữ ghi chú bằng LocalStorage
- Hỗ trợ Markdown
- Hoạt động offline nhờ Service Worker
- Giao diện hiện đại, dễ sử dụng

## Cài đặt & chạy ứng dụng
1. Clone hoặc tải về mã nguồn
2. Cài đặt các package:
   ```powershell
   npm install
   ```
3. Chạy ứng dụng:
   ```powershell
   npm run dev
   ```
4. Truy cập trình duyệt tại địa chỉ: [http://localhost:5173](http://localhost:5173)

## Cấu trúc thư mục
```
index.html
package.json
public/
  icons/
  manifest.json
  service-worker.js
src/
  index.css
  main.jsx
  NotesApp.jsx
```

## Hỗ trợ offline
- Ứng dụng sử dụng Service Worker để cache file tĩnh và manifest để cài đặt như PWA.
- Bạn có thể "Add to Home Screen" trên trình duyệt để sử dụng như app di động.

## Đóng góp
Mọi ý kiến đóng góp hoặc báo lỗi vui lòng gửi qua GitHub hoặc liên hệ trực tiếp.

---
Made with ❤️ by Huyen Trang
