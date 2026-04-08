import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useCreateCategory, useUpdateCategory } from "@/services/hooks/useCategory";
import type { TCategoryRes } from "@/types/category";

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  category?: TCategoryRes | null;
  mode: "create" | "edit";
  trigger?: React.ReactNode;
}

export const CategoryModal: React.FC<CategoryModalProps> = ({
  isOpen,
  onClose,
  category,
  mode,
  trigger,
}) => {
  const [formData, setFormData] = useState({
    name: "",
  });
  const [errors, setErrors] = useState<{ name?: string }>({});

  const createCategoryMutation = useCreateCategory();
  const updateCategoryMutation = useUpdateCategory();

  // Reset form when modal opens/closes or category changes
  useEffect(() => {
    if (isOpen) {
      if (mode === "edit" && category) {
        setFormData({
          name: category.name,
        });
      } else {
        setFormData({
          name: "",
        });
      }
      setErrors({});
    }
  }, [isOpen, mode, category]);

  const validateForm = () => {
    const newErrors: { name?: string } = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Vui lòng nhập tên thể loại";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Tên thể loại phải có ít nhất 2 ký tự";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      if (mode === "create") {
        await createCategoryMutation.mutateAsync({
          name: formData.name.trim(),
        });
      } else if (mode === "edit" && category) {
        await updateCategoryMutation.mutateAsync({
          id: category.id,
          name: formData.name.trim(),
        });
      }
      
      onClose();
    } catch (error) {
      console.error("Lỗi khi lưu thể loại:", error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    
    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const isLoading = createCategoryMutation.isPending || updateCategoryMutation.isPending;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "Thêm thể loại mới" : "Chỉnh sửa thể loại"}
          </DialogTitle>
          <DialogDescription>
            {mode === "create" 
              ? "Tạo một thể loại mới để quản lý sách." 
              : "Cập nhật thông tin thể loại."
            }
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Tên thể loại</Label>
              <Input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Nhập tên thể loại"
                className={errors.name ? "border-red-500" : ""}
                disabled={isLoading}
              />
              {errors.name && (
                <p className="text-sm text-red-600">{errors.name}</p>
              )}
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button
                type="button"
                variant="outline"
                disabled={isLoading}
              >
                Hủy
              </Button>
            </DialogClose>
            <Button
              type="submit"
              disabled={isLoading}
              className="min-w-[100px]"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  {mode === "create" ? "Đang thêm..." : "Đang cập nhật..."}
                </div>
              ) : (
                mode === "create" ? "Thêm Thể Loại" : "Lưu Thay Đổi"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}; 