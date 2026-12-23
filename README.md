# Kiến Hoa — React + TypeScript + Vite

## Mẫu thiết kế

Website được chuyển thể từ file **HO SO NANG LUC - CONG TY TNHH DV&XD KIEN HOA (1).pptx**, gồm 18 trang, do người dùng cung cấp ngày 23/12/2026.

- Font: Arial.
- Xanh chính: #00682E; xanh đậm: #00391B.
- Vàng: #B8892E; chữ vàng trên nền sáng: #8A6516.
- Nền trắng và #F2F6F1; chữ #1D2A22; đường viền #DFE5DF.
- Trang mở đầu theo bìa hồ sơ: tiêu đề xanh, đường kẻ vàng, các nhãn lĩnh vực và dải chân xanh đậm.
- Menu theo yêu cầu khách hàng: Giới thiệu – Nhân sự – Dự án – Hoạt động – Liên hệ.
- Bố cục điều chỉnh cho màn hình web; không phải bản chụp nguyên trang làm website.

## Nội dung và tài sản

- Giới thiệu: thư ngỏ, thông tin công ty và giá trị cốt lõi, trang 2–3.
- Nhân sự: 5 nhân sự và ảnh gốc từ trang 5. Không tổng hợp hạng chứng chỉ vì trang 5 và trang 17 có thông tin hạng giám sát giao thông khác nhau.
- Dự án: 8 dự án tại trang 6; nhấp mở trang chi tiết tương ứng từ trang 7–14.
- Hoạt động: 5 lĩnh vực từ trang 4 và quy trình 5 bước từ trang 15. Hồ sơ không có mục tin tức/sự kiện riêng.
- Liên hệ: thông tin từ trang 18.
- Logo, ảnh và 18 trang hồ sơ xuất từ PowerPoint nằm trong public/images/reference.
- Trình xem hồ sơ giữ tính năng cuộn, chọn trang và phóng to. Không có nút tải PowerPoint.
- Không dùng hình minh họa tự tạo hoặc ảnh từ nguồn bên ngoài.

## Chạy và build

npm install
npm run dev
npm run build

Vite tạo bản production trong dist. Bản xem trước mặc định: http://localhost:5173.

## Vị trí chỉnh sửa

- src/index.css: màu, kiểu chữ và bố cục responsive.
- src/components/Navbar.tsx: menu.
- src/components/About.tsx: giới thiệu.
- src/components/Team.tsx: nhân sự.
- src/data/company.ts: thông tin công ty và danh sách dự án.
- src/components/Services.tsx: lĩnh vực và quy trình hoạt động.
- src/data/profilePages.json: danh sách 18 trang hồ sơ.

## Kiểm tra

Đã chạy thành công TypeScript và Vite production build; kiểm tra 5 đích menu, 8 dự án, 18 trang và đường dẫn tài sản. Chưa kiểm tra giao diện tương tác trực tiếp trên Chrome vì công cụ không được cấp quyền truy cập trình duyệt trong phiên làm việc.
