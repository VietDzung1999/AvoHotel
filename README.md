# AvoHotel — Modern Hotel PMS (Frontend)

Giao diện người dùng (Frontend) thế hệ mới cho hệ thống quản lý khách sạn **AvoHotel PMS**, được thiết kế lại theo hướng hiện đại, tối ưu trải nghiệm thao tác nhanh cho lễ tân và vận hành khách sạn, kết nối trực tiếp với hệ thống Backend API hiện hữu.

## ✨ Tính năng chính

- **Reservation & Booking Management:**
  - Tạo mới đặt phòng (*New Reservation*) với chế độ **Quick Book** và form đầy đủ.
  - Chọn loại phòng (*Select Room Types*) trực quan theo ngày, số đêm, bảng giá (Code / Manual) và kiểm tra tình trạng trống/overbook theo thời gian thực.
  - Quản lý dịch vụ đi kèm (*Special Services*) hỗ trợ Open Price, Breakdown và tính tổng tự động.
  - Màn hình xác nhận đặt phòng (*Review & Confirm Booking*) tổng hợp đầy đủ thông tin khách, lưu trú, phòng và chi phí.
- **Front Desk & Room Operations:**
  - Sơ đồ phòng (*Room Map*) trực quan theo trạng thái (Vacant, In House, OOO/OOI, Dirty/Clean).
  - Quản lý buồng phòng (*Housekeeping*), bảo trì (*Maintenance*), và thu ngân (*Cashiering*).
- **Responsive & Modern UI:** Tối ưu mật độ hiển thị thông tin, hỗ trợ thao tác bàn phím và tương thích đa thiết bị.

## 🛠 Công nghệ sử dụng

- **Framework:** ReactJS (Vite)
- **Styling:** Tailwind CSS
- **State & Data Fetching:** RESTful API tích hợp từ Backend ASP.NET Core
- **Icons:** Lucide React

## 🚀 Cài đặt & Chạy dự án

### 1. Yêu cầu hệ thống
- Node.js >= 18.x
- npm hoặc yarn

### 2. Cài đặt thư viện
```bash
git clone [https://github.com/VietDzung1999/AvoHotel.git](https://github.com/VietDzung1999/AvoHotel.git)
cd AvoHotel
npm install