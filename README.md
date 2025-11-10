# CRM - Hệ thống Quản lý Khách hàng Doanh nghiệp

Ứng dụng web quản lý khách hàng doanh nghiệp được xây dựng với React, TypeScript, Vite, Tailwind CSS và shadcn/ui.

## Công nghệ sử dụng

- **Frontend Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4 + Custom Theme
- **UI Components**: shadcn/ui (Button, Card, Dialog, Input, Select, Toast, Table, Badge)
- **Routing**: React Router v6
- **State Management**: Zustand với localStorage persistence
- **Validation**: Zod
- **Charts**: Recharts
- **Date Formatting**: date-fns
- **Icons**: Lucide React

## Màu sắc thiết kế

- Primary: `#2b6cae` (Xanh dương)
- Secondary: `#f19b38` (Cam)
- Background: `#fefefe` (Trắng)
- Accent: `#92b5d7` (Xanh nhạt)

## Tính năng chính

### 1. Trang chủ
- **KPI Cards**: Hiển thị tổng số khách hàng, đã triển khai, đang triển khai
- **Tác vụ của tôi**: Grid 3 cột với các khách hàng đang hoạt động (không ở trạng thái Closure/Canceled)

### 2. Quản lý khách hàng
- **Data Table** với sorting, pagination, sticky header
- **Bộ lọc đa tiêu chí**: Khách hàng, Miền, Loại dịch vụ, Trạng thái, Người xử lý, Chi nhánh
- **Nút Thêm mới** điều hướng tới form tạo khách hàng

### 3. Tạo mới khách hàng
- Form validation với Zod
- Trạng thái mặc định "Initiation" (không cho đổi khi tạo mới)
- Validation:
  - Tất cả trường bắt buộc
  - Ngày kết thúc ≥ ngày bắt đầu
  - Tên khách hàng không trùng
- Toast notification cho thành công/lỗi

### 4. Chi tiết khách hàng
- **Pipeline** thể hiện tiến độ: Initiation → Planning → Execution → MornitorNControl → Closure
  - Bước đã xong: Xanh lá + icon check
  - Bước hiện tại: Cam (Secondary)
  - Bước chưa tới: Xám nhạt
- **Checklist theo từng giai đoạn** (accordion):
  - Progress bar cho mỗi phase
  - Tải file đính kèm cho các item đã hoàn thành
- **Chế độ xem/chỉnh sửa**:
  - View: Hiển thị thông tin khách hàng
  - Edit: Cho phép chỉnh sửa tất cả trường kể cả trạng thái
  - Nút "Dừng triển khai": Dialog yêu cầu nhập lý do, set status = Canceled

### 5. Báo cáo
- **Bộ lọc**: Mốc thời gian (Tuần/Tháng/Quý/Năm), Khách hàng
- **KPI Cards**: Tổng số KH đã triển khai, Tổng giao dịch, Giá trị giao dịch, CASA bình quân
- **Charts** (Recharts):
  - Biểu đồ cột: Số lượng giao dịch
  - Biểu đồ đường: Giá trị giao dịch
  - Biểu đồ đường: CASA bình quân

## Mock Data

Ứng dụng có 12 khách hàng mẫu:
- Thegioididong, Viettel, Sabeco, Shopee, Sendo, Momo, VNPTPay, FPT, VNG, Tiki, PNJ, Grab

Mỗi khách hàng có checklist đầy đủ cho 5 giai đoạn:
- **Initiation**: Đề xuất hợp tác, Project Scope, Contract & Legal, NDA, Virtual Account Contract
- **Planning**: Requirements gathering, Technical spec, Project Management Plan, BRD
- **Execution**: Connection Setup, Testing, System Integration, API Development, UAT
- **MornitorNControl**: SIT/UAT Results, Project Updates
- **Closure**: Acceptance Document, Golive Checklist, User Guideline

## Cài đặt và chạy

### Yêu cầu
- Node.js >= 18.x
- npm >= 9.x

### Cài đặt dependencies
```bash
npm install
```

### Chạy development server
```bash
npm run dev
```

Ứng dụng sẽ chạy tại: http://localhost:5173

### Build production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

## Cấu trúc thư mục

```
src/
├── components/
│   ├── ui/           # shadcn/ui components
│   ├── layout/       # Sidebar, Header, Layout
│   ├── customers/    # CustomerTable, FiltersBar, Pipeline, Checklist
│   └── common/       # KpiCards, TaskCards
├── pages/            # Home, CustomersList, CustomerNew, CustomerDetail, Reports
├── store/            # Zustand store với localStorage
├── lib/              # utils, validation, mock data
├── types/            # TypeScript type definitions
├── App.tsx           # Router configuration
└── main.tsx          # Entry point
```

## Acceptance Criteria (Đạt)

✅ Sidebar hoạt động & highlight đúng trang
✅ Trang chủ: KPI đúng, Tác vụ của tôi chỉ hiển thị KH không ở Closure/Canceled
✅ Danh sách KH: sort, paginate, filter hoạt động kết hợp
✅ Tạo mới: Trạng thái luôn Initiation & không chỉnh được, validate đầy đủ
✅ Chi tiết: Pipeline hiển thị màu & check đúng, checklist có thể tải file
✅ Chỉnh sửa: Đổi trạng thái được, "Dừng triển khai" có popup nhập lý do
✅ Báo cáo: Filter thời gian & khách hàng, charts hiển thị đúng
✅ State lưu vào localStorage, reload vẫn còn data
✅ Responsive: >=320px, grid 3 card/hàng co giãn
✅ Code sạch, component hóa, có comment

## Hướng dẫn sử dụng

### 1. Xem danh sách khách hàng
- Click "Quản lý khách hàng" trên sidebar
- Sử dụng bộ lọc để tìm kiếm khách hàng
- Click vào hàng để xem chi tiết

### 2. Thêm khách hàng mới
- Click "Thêm mới Khách hàng"
- Điền đầy đủ thông tin (trạng thái tự động là "Khởi tạo")
- Click "Tạo mới"

### 3. Chỉnh sửa khách hàng
- Vào chi tiết khách hàng
- Click "Chỉnh sửa"
- Thay đổi thông tin và click "Xác nhận"
- Hoặc click "Dừng triển khai" để hủy dự án

### 4. Xem báo cáo
- Click "Báo cáo" trên sidebar
- Chọn mốc thời gian và khách hàng
- Xem các biểu đồ và thống kê

## Responsive Design

- **Desktop** (≥1024px): Grid 3 cột, sidebar cố định
- **Tablet** (768px - 1023px): Grid 2 cột
- **Mobile** (320px - 767px): Grid 1 cột

## Ghi chú kỹ thuật

- Sử dụng Tailwind CSS v4 với @import "tailwindcss"
- localStorage key: `crm-app-state`
- Zod schema cho form validation
- React Router với BrowserRouter
- Toast notifications cho mọi thao tác
- Empty states cho danh sách trống
- Loading states khi cần thiết

## License

MIT

---

**Được xây dựng với ❤️ bởi Senior Frontend Engineer**
