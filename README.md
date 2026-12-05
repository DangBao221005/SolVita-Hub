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
- Database & DevOps: PostgreSQL 16 (library_db), Docker, Docker Compose (docker-compose.yml)

## Cấu trúc thư mục
- backend/: config/, core/, models/, routes/, schemas/, services/, main.py, requirements.txt
- frontend/: public/, src/, components.json, vite.config.ts
- docker-compose.yml: Cấu hình khởi chạy container cơ sở dữ liệu PostgreSQL

## Hướng dẫn cài đặt & chạy Local

### Bước 1: Khởi chạy Database (PostgreSQL) bằng Docker Compose
1. Đảm bảo đã cài đặt và mở **Docker Desktop**.
2. Tạo file `.env` trong `backend/` và `frontend/` theo thông số môi trường local của bạn.
3. Tại thư mục gốc dự án, mở Terminal và chạy:
   `docker compose up -d`

### Bước 2: Khởi chạy Backend (FastAPI)
1. Di chuyển vào thư mục `backend` (`cd backend`) và kích hoạt môi trường ảo (`.\venv\Scripts\Activate.ps1`).
2. Cài đặt thư viện (nếu chạy lần đầu): `python -m pip install -r requirements.txt`
3. Chạy server:
   `python -m uvicorn main:app --reload`
   *(Tài liệu API Swagger UI: `http://127.0.0.1:8000/docs`)*

### Bước 3: Khởi chạy Frontend (React + Vite)
1. Mở Terminal mới, di chuyển vào thư mục `frontend` (`cd frontend`).
2. Cài gói (nếu chạy lần đầu): `npm install`
3. Khởi chạy ứng dụng:
   `npm run dev`
   *(Truy cập giao diện web tại: `http://localhost:5173/library`)*