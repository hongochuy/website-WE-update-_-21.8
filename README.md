# Wine Embassy — Website B2B (v7.1)

Website tĩnh, đã cập nhật theo *Feedback Website WE* (đợt 1) và *Feedback Website WE đợt 2*.

## Cấu trúc trang

| File | Menu | Ghi chú |
|---|---|---|
| `index.html` | (icon home) | Homepage |
| `our-story.html` | Our Story | Hành trình, đội ngũ, Key Metrics, bản đồ khách hàng 3 miền |
| `portfolio.html` | **Our Wines** | Wine Regions → All Wines → SKU theo use case → logo nhà vang |
| `wine.html` | — | **Landing page riêng cho từng chai** (`wine.html?sku=...`) |
| `collections.html` | **Our Collections** | Chọn theo mô hình kinh doanh + 8 collections |
| `collection.html` | — | **Landing page riêng cho từng collection** (`collection.html?c=...`) |
| `services.html` | **What We Serve** | Đổi tên từ Services |
| `blog.html` | Blog | Câu chuyện nhà vang, kiến thức, HORECA insight, hướng dẫn |
| `news.html` | Our News | Sự kiện đã tổ chức & tham gia |
| `article.html` | — | Trang chi tiết dùng chung cho Blog (`?id=`) và News (`?type=news&id=`) |

Thứ tự menu: **Our Story › Our Wines › Our Collections › What We Serve › Blog › Our News**, có icon trang chủ đặt trước Our Story.

## Assets

- `assets/site.css` — CSS dùng chung (header, mega menu, search overlay, footer, wine regions, blog/news…)
- `assets/site.js` — JS dùng chung (mega menu, tìm SKU, copy hotline, tasting list, logo marquee, partner wall)
- `assets/collections-data.js` — dữ liệu collections (dùng chung cho `collections.html` + `collection.html`)
- `assets/stories-data.js` — dữ liệu bài viết Blog
- `assets/news-data.js` — dữ liệu sự kiện Our News
- `assets/images/doingu.jpg` — ảnh bìa & ảnh đội ngũ trang Our Story

## Cập nhật ở đợt 2

- **Header**: nút điện thoại chỉ còn icon — bấm vào mở popup hiển thị số, có nút *Gọi ngay* và *Copy số*.
- **Mega menu Our Wines**: cột *Loại vang* rút còn Champagne / Vang nổ (đưa lên đầu), Vang đỏ, Vang trắng, Vang hồng, Vang ngọt.
- **Footer (mọi trang)**: liên hệ chỉ còn 1 hotline + email + Zalo OA; giờ làm việc nằm chung cột Showroom; đã bỏ dải logo đối tác chạy ngang.
- **Homepage**: Portfolio 2026 đưa nút *Khám phá portfolio* sang phải cùng hàng mô tả; khối Services đổi thành tiêu đề + CTA cùng hàng, bên dưới là panel ngang chia đôi Showroom / Account Manager.
- **Our Wines**: bản đồ thế giới dựng lại từ Natural Earth 50m, xử lý đúng kinh tuyến 180 nên không còn vệt ngang; trên mobile bản đồ cuộn ngang được.
- **Our Story**: section *Hai thế mạnh — Một bước tiến chung* thiết kế lại (2 khối năng lực + chuỗi 5 bước + 3 lợi thế) để làm rõ giá trị hợp nhất với Vier Fine Wines; bản đồ Việt Nam đổi sang tông hồng có hiệu ứng phát sáng; đã bỏ *One team*, *Bốn nguyên tắc* và khối dẫn sang Blog.
- **What We Serve**: bỏ *6 bước từ brief đến follow-up*, *Xem những gì Wine Embassy đã tuyển chọn sẵn* và *Câu hỏi thường gặp*.
- **Our News**: bài viết được nhóm theo năm, có bộ lọc năm riêng.
- **Responsive**: rà lại ở 360 / 390 / 430 / 768 / 1024 / 1440 px — không còn tràn ngang; trustbar cuộn ngang 1 dòng, 3 nút icon giữ nguyên trên mobile, tasting list tự thu gọn.

## Sửa lỗi v7.1 — thanh menu dính

Trước đó thanh menu chỉ chạy theo khi cuộn ở trang chủ, các trang còn lại thì cuộn mất.

Nguyên nhân: `body { overflow-x: hidden }` biến `body` thành scroll container, khiến
`position: sticky` của `.nav` bám theo body thay vì viewport nên không bao giờ dính.
Trang chủ không bị vì nav ở đó dùng `position: fixed` (class `.is-scrolled`).

Đã xử lý:

- Đổi `overflow-x: hidden` → `overflow-x: clip` trên `html, body` (clip chặn tràn ngang
  nhưng không tạo scroll container nên sticky hoạt động bình thường).
- `.page-inner .nav` chốt `position: sticky; top: 0; z-index: 120` cho mọi trang con.
- Thêm trạng thái `.is-scrolled` cho trang con: nav thu gọn, nền mờ và đổ bóng nhẹ khi
  cuộn — giống hành vi ở trang chủ.
- Menu mobile khi mở không còn khoá scroll bằng `body { overflow: hidden }` (cũng phá
  sticky); thay bằng overlay phủ kín màn hình và tự cuộn bên trong, nav vẫn hiển thị.
- `scroll-padding-top` chỉnh lại (108px desktop / 88px mobile) để link neo `#` không bị
  nav che.

## Cần thay trước khi go-live

Số điện thoại, email và link Zalo hiện đang là **placeholder**. Sửa ở 2 nơi:

1. `assets/site.js` — không cần sửa.
2. Trong tất cả file `.html`, tìm và thay:
   - `028 3636 3931` / `tel:+842836363931` — hotline B2B (popup ở header + footer)
   - `b2b@wineembassy.vn` — email sales
   - `https://zalo.me/0906808766` — nút Zalo trên header + nút "Quan tâm Zalo OA" ở footer

Popup hotline nằm trong `.phone-pop`: sửa cả số hiển thị (`.phone-pop-num`), link `tel:` và thuộc tính `data-copy` của `.phone-pop-copy`.

Khối Zalo OA ở footer được đánh dấu bằng `[data-zalo-oa]`; nếu muốn nhúng Zalo OA plugin chính thức, thay nội dung bên trong khối này bằng script của Zalo.

## Ghi chú triển khai

- Giao diện responsive cho desktop, tablet và mobile (đã kiểm tra ở 1440 / 834 / 390 px).
- Giá sản phẩm không hiển thị công khai; khách chọn chai vào `Tasting list` rồi chuyển sang form đặt lịch.
- Danh sách tasting lưu trong `localStorage`, giữ nguyên khi chuyển trang.
- Form, newsletter và lịch tasting hiện là prototype front-end — khi triển khai thật cần nối với CRM / email / API nội bộ.
- Logo đối tác trong `assets/site.js` (`WINERIES`, `BIZ`, `partnersA`, `partnersB`) đang là dạng chữ; thay bằng file logo chính thức sau khi xác nhận quyền sử dụng.
- Bản đồ Wine Regions ở `portfolio.html` gồm 12 quốc gia; thêm/bớt bằng cách sửa `.wr-grid` và toạ độ pin trong SVG.
