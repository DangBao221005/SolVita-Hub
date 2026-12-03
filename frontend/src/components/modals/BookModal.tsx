import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Import các hook xử lý sách và thể loại
import { useCreateBook, useUpdateBook, useGetAllBook } from "@/services/hooks/useBook";
import { useGetAllCategory } from "@/services/hooks/useCategory";
import type { TBookRes } from "@/types/book";

interface BookModalProps {
  isOpen: boolean;
  onClose: () => void;
  book?: TBookRes | null;
  mode: "create" | "edit";
}

export const BookModal: React.FC<BookModalProps> = ({
  isOpen,
  onClose,
  book,
  mode,
}) => {

  // ==================== STATE CỦA FORM ====================
  // Nhiệm vụ: Lưu dữ liệu form và lỗi validation
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    year: "",
    quantity: "",
    category_id: "",
  });

  const [errors, setErrors] = useState<{
    title?: string;
    author?: string;
    year?: string;
    quantity?: string;
    category_id?: string;
  }>({});

  // ==================== HOOKS VÀ MUTATIONS ====================
  // Nhiệm vụ: Khởi tạo mutation để tạo/sửa sách và lấy dữ liệu cần thiết
  const createBookMutation = useCreateBook();
  const updateBookMutation = useUpdateBook();
  
  // Lấy danh sách tất cả sách để kiểm tra trùng lặp
  const { data: allBooks = [] } = useGetAllBook();
  const { data: categories = [], isLoading: categoriesLoading } = useGetAllCategory();

  // ==================== USEEFFECT ĐỔ DỮ LIỆU ====================
  // Nhiệm vụ: Khi modal mở, đổ dữ liệu nếu sửa hoặc reset nếu thêm mới
  useEffect(() => {
    if (isOpen) {
      if (mode === "edit" && book) {
        setFormData({
          title: book.title,
          author: book.author,
          year: book.year.toString(),
          quantity: book.quantity.toString(),
          category_id: book.category.id.toString(),
        });
      } else {
        setFormData({
          title: "",
          author: "",
          year: "",
          quantity: "",
          category_id: "",
        });
      }
      setErrors({});
    }
  }, [isOpen, mode, book]);

  // ==================== VALIDATE FORM ====================
  // Nhiệm vụ: Kiểm tra toàn bộ form có hợp lệ không trước khi submit
  const validateForm = () => {
    const newErrors: typeof errors = {};

    // 1. Kiểm tra để trống và độ dài
    if (!formData.title.trim()) {
      newErrors.title = "Vui lòng nhập tên sách";
    } else if (formData.title.trim().length < 2) {
      newErrors.title = "Tên sách phải có ít nhất 2 ký tự";
    }

    // --- LOGIC KIỂM TRA TRÙNG LẶP (CÁCH 1) ---
    const isDuplicate = allBooks.some(
      (b) =>
        b.title.toLowerCase().trim() === formData.title.toLowerCase().trim() &&
        b.author.toLowerCase().trim() === formData.author.toLowerCase().trim() &&
        (mode === "create" || b.id !== book?.id)
    );

    if (isDuplicate) {
      newErrors.title = "Sách này đã tồn tại!";
    }

    // 2. Kiểm tra năm xuất bản
    if (!formData.year.trim()) {
      newErrors.year = "Vui lòng nhập năm xuất bản";
    } else {
      const year = parseInt(formData.year);
      if (isNaN(year) || year < 1800 || year > new Date().getFullYear()) {
        newErrors.year = "Năm xuất bản không hợp lệ";
      }
    }

    // 3. Kiểm tra số lượng
    if (!formData.quantity.trim()) {
      newErrors.quantity = "Vui lòng nhập số lượng";
    } else {
      const q = parseInt(formData.quantity);
      if (isNaN(q) || q < 1) {
        newErrors.quantity = "Số lượng ít nhất là 1";
      }
    }

    // 4. Kiểm tra thể loại
    if (!formData.category_id) {
      newErrors.category_id = "Vui lòng chọn một thể loại";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ==================== HANDLE SUBMIT ====================
  // Nhiệm vụ: Xử lý khi người dùng nhấn nút lưu (thêm hoặc sửa sách)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const payload = {
        title: formData.title.trim(),
        author: formData.author.trim(),
        year: parseInt(formData.year),
        quantity: parseInt(formData.quantity),
        category_id: parseInt(formData.category_id),
      };

      if (mode === "create") {
        await createBookMutation.mutateAsync(payload);
      } else if (mode === "edit" && book) {
        await updateBookMutation.mutateAsync({
          id: book.id,
          ...payload,
        });
      }

      onClose();
    } catch (error) {
      console.error("Lỗi khi lưu sách:", error);
    }
  };

  // ==================== HANDLE INPUT CHANGE ====================
  // Nhiệm vụ: Cập nhật giá trị khi người dùng gõ vào input và xóa lỗi
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  // ==================== HANDLE SELECT CHANGE ====================
  // Nhiệm vụ: Cập nhật thể loại khi chọn từ dropdown và xóa lỗi
  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, category_id: value }));
    if (errors.category_id) {
      setErrors((prev) => ({ ...prev, category_id: undefined }));
    }
  };

  // ==================== KIỂM TRA ĐANG LOADING ====================
  // Nhiệm vụ: Kiểm tra đang gửi API để disable nút và input
  const isLoading = createBookMutation.isPending || updateBookMutation.isPending;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "Thêm sách mới" : "Chỉnh sửa sách"}
          </DialogTitle>
          <DialogDescription>
            {mode === "create"
              ? "Tạo một mục sách mới vào thư viện."
              : "Cập nhật thông tin sách."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Tên sách</Label>
              <Input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Ví dụ: Dế Mèn Phiêu Lưu Ký"
                className={errors.title ? "border-red-500 shadow-sm" : ""}
                disabled={isLoading}
              />
              {errors.title && (
                <p className="text-xs font-medium text-red-500">{errors.title}</p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="author">Tác giả</Label>
              <Input
                id="author"
                name="author"
                value={formData.author}
                onChange={handleInputChange}
                placeholder="Nhập tên tác giả"
                className={errors.author ? "border-red-500" : ""}
                disabled={isLoading}
              />
              {errors.author && (
                <p className="text-xs font-medium text-red-500">{errors.author}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="year">Năm xuất bản</Label>
                <Input
                  id="year"
                  name="year"
                  type="number"
                  value={formData.year}
                  onChange={handleInputChange}
                  placeholder="YYYY"
                  disabled={isLoading}
                />
                {errors.year && (
                  <p className="text-xs font-medium text-red-500">{errors.year}</p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="quantity">Số lượng</Label>
                <Input
                  id="quantity"
                  name="quantity"
                  type="number"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  disabled={isLoading}
                />
                {errors.quantity && (
                  <p className="text-xs font-medium text-red-500">{errors.quantity}</p>
                )}
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="category">Thể loại</Label>
              <Select
                value={formData.category_id}
                onValueChange={handleSelectChange}
                disabled={isLoading || categoriesLoading}
              >
                <SelectTrigger className={errors.category_id ? "border-red-500" : ""}>
                  <SelectValue placeholder="Chọn một thể loại" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id.toString()}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.category_id && (
                <p className="text-xs font-medium text-red-500">{errors.category_id}</p>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
              Hủy
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Đang lưu..." : mode === "create" ? "Thêm ngay" : "Lưu thay đổi"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};