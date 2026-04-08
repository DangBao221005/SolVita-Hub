from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

from models.user import User
from config.database import Base, engine
from core.exception_handlers import http_exception_handler
from core.oauth2 import get_current_user

from routes import auth, category, book, borrow

# 1. Khởi tạo App
app = FastAPI(title="Library Management System API")

# 2. Cấu hình CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],  # Đã sửa lại chỗ này (chỉ còn dấu sao trong ngoặc)
    allow_headers=["*"],  # Đã sửa lại chỗ này
    expose_headers=["*"]
)

# 3. Khởi tạo Database và Exception Handler
Base.metadata.create_all(bind=engine)
app.add_exception_handler(HTTPException, http_exception_handler)

# 4. Đưa các Router vào
app.include_router(auth.router, prefix="/api")
app.include_router(category.router, prefix="/api")
app.include_router(book.router, prefix="/api")
app.include_router(borrow.router, prefix="/api")


@app.get("/")
def root(current_user: User = Depends(get_current_user)):
    return {"message": "Library Management System is Online!"}

# --- KHỞI CHẠY SERVER ---
if __name__ == "__main__":
    print("--- Đang khởi động Backend Library System ---")
    uvicorn.run(
        "main:app", 
        host="127.0.0.1", 
        port=8000, 
        reload=True
    )