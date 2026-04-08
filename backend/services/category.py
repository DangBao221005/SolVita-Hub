from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError
from typing import List

from models.categories import Category
from schemas.category import CategoryCreate
from schemas.response_custom import ResponseSchema


def create_category(category: CategoryCreate, db: Session) -> ResponseSchema:
    try:
        new_category = Category(name=category.name)
        db.add(new_category)
        db.commit()
        db.refresh(new_category)
    except SQLAlchemyError as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Database error: {str(e)}",
        )
    return ResponseSchema(
        status="success",
        message="Category created successfully",
        data=new_category,
    )


def get_all_categories(db: Session) -> ResponseSchema:
    try:
        categories_db = db.query(Category).all()
    except SQLAlchemyError as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Database error: {str(e)}",
        )
    return ResponseSchema(
        status="success",
        message="Categories fetched successfully",
        data=categories_db,
    )


def update_category(
    category_id: int,
    category: CategoryCreate,
    db: Session,
) -> ResponseSchema:
    try:
        category_db = db.query(Category).filter(Category.id == category_id).first()
        if not category_db:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Category not found",
            )
        category_db.name = category.name
        db.commit()
        db.refresh(category_db)
    except SQLAlchemyError as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Database error: {str(e)}",
        )
    return ResponseSchema(
        status="success",
        message="Category updated successfully",
        data=category_db,
    )


# --- CHỨC NĂNG XÓA THỂ LOẠI (MỚI THÊM) ---
def delete_category(category_id: int, db: Session) -> ResponseSchema:
    try:
        # 1. Tìm thể loại trong database
        category_db = db.query(Category).filter(Category.id == category_id).first()
        
        # 2. Nếu không tìm thấy thì báo lỗi 404
        if not category_db:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Không tìm thấy thể loại này để xóa Bảo ơi!",
            )

        # 3. Kiểm tra ràng buộc: Nếu thể loại đang có sách thì không cho xóa
        # (Lưu ý: thuộc tính 'books' tùy thuộc vào cách Bảo đặt tên relationship trong Model)
        if hasattr(category_db, 'books') and len(category_db.books) > 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Thể loại này đang có sách, Bảo phải xóa sách trước khi xóa thể loại này nhé!",
            )

        # 4. Tiến hành xóa vĩnh viễn
        db.delete(category_db)
        db.commit()

    except SQLAlchemyError as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Lỗi Database khi xóa: {str(e)}",
        )
    except HTTPException as he:
        # Chuyển tiếp các lỗi đã bắt được ở trên
        raise he

    return ResponseSchema(
        status="success",
        message="Đã xóa thể loại thành công khỏi Database!",
        data=True,
    )