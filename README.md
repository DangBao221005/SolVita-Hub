# SolVita-Hub — Hệ Thống Quản Lý Thư Viện Trực Tuyến

Ứng dụng web quản lý thư viện toàn diện xây dựng theo kiến trúc tách biệt Backend RESTful API (Python / FastAPI) và Frontend SPA (React / TypeScript / Vite / shadcn-ui), hỗ trợ đóng gói triển khai nhanh bằng Docker Compose.

## Tính năng chính
- Xác thực & Phân quyền: Đăng ký, đăng nhập và bảo mật API bằng JWT kết hợp OAuth2 (core/jwt.py, core/oauth2.py, routes/auth.py).
- Quản lý Kho sách & Danh mục: Thêm, sửa, xóa, tìm kiếm đầu sách (routes/book.py, services/book.py) và quản lý danh mục thể loại (routes/category.py, services/category.py).
- Quản lý Mượn / Trả sách: Tạo phiếu mượn, cập nhật trạng thái trả sách và kiểm soát nghiệp vụ tập trung (routes/borrow.py, services/borrow.py).
- Giao diện hiện đại & Kiến trúc phân lớp: Frontend xây dựng bằng React + TypeScript với bộ component shadcn/ui; Backend tổ chức tách bạch config/, core/, models/, schemas/, services/ và routes/.

## Công nghệ sử dụng
- Frontend: React, TypeScript, Vite, Tailwind CSS, shadcn/ui (components.json)
- Backend: Python, FastAPI, Pydantic, SQLAlchemy, JWT / OAuth2, Bcrypt
- Database & DevOps: MySQL (library_db), Docker, Docker Compose (docker-compose.yml)

## Cấu trúc thư mục
- backend/: config/, core/, models/, routes/, schemas/, services/, main.py, requirements.txt
- frontend/: public/, src/, components.json, vite.config.ts
- docker-compose.yml: Cấu hình khởi chạy đa container

## Hướng dẫn cài đặt & chạy Local

### Cách 1: Chạy bằng Docker Compose (Khuyên dùng)
1. Đảm bảo máy đã cài đặt **Docker Desktop**.
2. Tạo file `.env` trong `backend/` và `frontend/` theo thông số môi trường local của bạn.
3. Tại thư mục gốc dự án, mở Terminal và chạy:
   `docker-compose up --build`

### Cách 2: Chạy thủ công từng phần
1. **Khởi chạy Backend (FastAPI):** Mở Terminal, di chuyển vào thư mục `backend` (`cd backend`), kích hoạt môi trường ảo (`venv\Scripts\activate`), cài thư viện (`pip install -r requirements.txt`) và chạy server:
   `uvicorn main:app --reload`
   *(Sau khi server chạy thành công, mở tài liệu API Swagger UI tại địa chỉ local: `http://127.0.0.1:8000/docs`)*
2. **Khởi chạy Frontend (React + Vite):** Mở Terminal mới, di chuyển vào thư mục `frontend` (`cd frontend`), cài gói (`npm install`) và khởi chạy:
   `npm run dev`
