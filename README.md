# Kiến Hoa Website — React + TypeScript + Vite

Website giới thiệu doanh nghiệp Kiến Hoa, sử dụng:

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- Framer Motion

## Giao diện

- Xanh nhạt `#BBDEA4`: nền chính.
- Olive `#9BBA74`: các khối giới thiệu và liên hệ.
- Cam đất `#E58E61`: điểm nhấn và hình minh họa.
- Đỏ đậm `#A20409`: tiêu đề, nút, hồ sơ pháp lý và chân trang.
- Chữ nội dung dùng màu mực tối để đảm bảo độ tương phản.

Giao diện có bố cục responsive, menu di động và minh họa kiến trúc SVG. Ảnh công trình chưa có được ghi rõ là hình minh họa; thông tin pháp lý và liên hệ nằm trong `src/data/company.ts`.

## Chạy local

```bash
npm install
npm run dev
```

Build production:

```bash
npm run build
```

## Thêm ảnh

1. Chép ảnh vào `public/images/`.
2. Mở `src/data/company.ts`.
3. Điền đường dẫn tại `heroImage`, `logoImage` và `gallery`.

Ví dụ:

```ts
heroImage: '/images/hero.jpg',
logoImage: '/images/logo-kien-hoa.png',
```

Khi có đường dẫn ảnh, ảnh thật sẽ thay thế hình minh họa tương ứng.

## Chỉnh dịch vụ

Do hồ sơ doanh nghiệp cung cấp chưa liệt kê chi tiết ngành nghề, mục `services` trong `src/data/company.ts` đang là placeholder. Thay nội dung ở đó bằng dịch vụ thực tế.

## Deploy Vercel

Push project lên GitHub và import vào Vercel. Framework preset chọn `Vite`; Build Command `npm run build`; Output Directory `dist`.## Giao di?n v? n?i dung

Giao di?n theo h? s? n?ng l?c: xanh r?u ??m (#4B6142), xanh l? nh?t, cam ??t v? tr?ng. Kh?ng s? d?ng m?u #F0EBD6.

- Logo: public/images/brand/logo-kien-hoa.jpg.
- ?nh b?a ???c xu?t tr?c ti?p t? trang ??u PDF.
- 18 ?nh thi?t k? WebP: 5 c?nh quan hoa xu?n, 4 c?ng tr?nh d?n d?ng, 9 n?i th?t.
- Danh m?c c? b? l?c, xem ?nh l?n, ?i?u h??ng b?ng ph?m m?i t?n v? ??ng b?ng Escape.
- Th?ng tin doanh nghi?p, d?ch v? v? danh m?c ?nh n?m trong src/data/company.ts.

## Ho so nang luc: xem truc tuyen

Ho so duoc hien thi bang 11 anh WebP trong public/images/profile, voi chon trang va phong to. Ban PDF goc khong nam trong public hoac ban build. Khong co nut tai file. Day khong phai DRM: nguoi xem van co the luu anh/chup man hinh. Ban PDF tung duoc phat hanh van co the con trong lich su Git hoac cache cu.
