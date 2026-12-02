# Website Vilavi, phương án 2 (phong cách bento)

Dùng chung nội dung với phương án 1, giao diện theo demo bento. Trang tĩnh dựng bằng Node.js, không cần cài thư viện.

## Chạy tại máy

```
npm run dev
```

Mở http://localhost:4182

## Sửa nội dung

| Cần sửa | File |
|---|---|
| Sản phẩm, thông tin công ty, câu giới thiệu | `src/data.js` |
| Trang chủ | `src/theme-bento.js` |
| Các trang còn lại | `src/pages.js` |
| Màu và bố cục | `src/styles/bento.css`, `src/styles/base.css` |
| Ảnh, logo, clip | `public/assets/` |

## Đưa lên GitHub Pages

Settings > Pages > Source chọn **GitHub Actions**. Trang công khai thì ai cũng xem được.

## Cần làm trước khi dùng chính thức

- [ ] Xác nhận quyền sử dụng 3 ảnh trong `public/assets/demo/` (người mẫu, vận động viên)
- [ ] Thay ảnh vận động viên: ảnh gốc có sản phẩm thương hiệu khác, đã cắt và xóa logo tạm
- [ ] Ảnh bàn tay cầm hũ LunaVita có chữ nhỏ bị sai chính tả, cần ảnh bao bì thật
- [ ] Thay clip banner (còn chữ tạm)
- [ ] Hotline, email, mạng xã hội
- [ ] Pháp chế duyệt nội dung sản phẩm
