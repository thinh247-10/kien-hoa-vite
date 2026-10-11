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

Push project lên GitHub và import vào Vercel. Framework preset chọn `Vite`; Build Command `npm run build`; Output Directory `dist`.
