import React, { useState, useMemo } from "react";
import { Tag, Search, Plus, Edit, Trash2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Import đầy đủ các hook cần thiết
import { useGetAllCategory, useDeleteCategory } from "@/services/hooks/useCategory";
import { useGetAllBook } from "@/services/hooks/useBook"; 
import { CategoryModal } from "@/components/modals/CategoryModal";
import type { TCategoryRes } from "@/types/category";

export const ManageCategory = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<TCategoryRes | null>(null);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");

  // Khai báo các hook lấy dữ liệu
  const { data: categories = [], isLoading: catLoading } = useGetAllCategory();
  const { data: books = [], isLoading: bookLoading } = useGetAllBook(); 
  
  // Khai báo hook xóa thật sự
  const deleteCategoryMutation = useDeleteCategory();

  // Logic tìm kiếm thể loại
  const filteredCategories = useMemo(() => {
    return categories.filter(
      (category) =>
        category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        category.id.toString().includes(searchTerm.toLowerCase())
    );
  }, [categories, searchTerm]);

  const handleOpenCreateModal = () => {
    setModalMode("create");
    setSelectedCategory(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (category: TCategoryRes) => {
    setModalMode("edit");
    setSelectedCategory(category);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCategory(null);
  };

  // --- LOGIC XÓA THỰC TẾ ---
  const handleDeleteCategory = (id: number, name: string) => {
    // 1. Kiểm tra xem có cuốn sách nào đang dùng thể loại này không
    const isCategoryInUse = books.some((book) => Number(book.category.id) === Number(id));

    if (isCategoryInUse) {
      // Nếu đang có sách sử dụng, chặn luôn và báo lỗi để tránh lỗi Foreign Key trong DB
      alert(
        `KHÔNG THỂ XÓA!\n\nThể loại "${name}" đang có sách thuộc về nó. Bảo hãy xóa hoặc đổi thể loại cho các cuốn sách liên quan trước khi xóa thể loại này nhé!`
      );
      return;
    }

    // 2. Nếu không có sách nào dùng, hiện confirm xác nhận xóa vĩnh viễn
    const confirmDelete = window.confirm(
      `Bảo có chắc chắn muốn xóa vĩnh viễn thể loại "${name}" không?\n(Dữ liệu sẽ bị xóa khỏi Database và không thể khôi phục).`
    );
    
    if (confirmDelete) {
      // Gửi yêu cầu DELETE lên Backend thông qua hook mutation
      deleteCategoryMutation.mutate(id);
    }
  };

  // Hiển thị màn hình loading khi đang tải dữ liệu ban đầu
  if (catLoading || bookLoading) {
    return (
      <div className="w-full flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-gray-600 font-medium">Đang kiểm tra dữ liệu hệ thống...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 font-sans">Quản lý thể loại sách</h1>
            <p className="text-gray-600">Tổ chức và phân loại thể loại sách của thư viện</p>
          </div>
          <Button variant="secondary" className="bg-slate-800 text-white hover:bg-slate-700" onClick={handleOpenCreateModal}>
            <Plus className="h-4 w-4 mr-2" />
            Thêm thể loại mới
          </Button>
        </div>

        <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Tìm kiếm theo mã hoặc tên thể loại..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 focus-visible:ring-blue-500"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50/50">
              <TableHead className="font-semibold w-[150px] text-gray-700">Mã thể loại</TableHead>
              <TableHead className="font-semibold text-gray-700">Tên thể loại</TableHead>
              <TableHead className="font-semibold text-center text-gray-700">Tình trạng</TableHead>
              <TableHead className="font-semibold text-center w-[250px] text-gray-700">Thao tác</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCategories.length > 0 ? (
              filteredCategories.map((category) => {
                // Kiểm tra xem thể loại này có đang được sử dụng hay không
                const inUse = books.some((book) => book.category.id === category.id);
                // Kiểm tra xem mục này có đang trong quá trình bị xóa hay không
                const isDeleting = deleteCategoryMutation.isPending && deleteCategoryMutation.variables === category.id;
                
                return (
                  <TableRow key={category.id} className="hover:bg-gray-50 transition-colors">
                    <TableCell className="font-mono text-gray-500">#{category.id}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700 border border-blue-100">
                        {category.name}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      {inUse ? (
                        <span className="text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded-md flex items-center justify-center gap-1 w-fit mx-auto border border-orange-100">
                          <AlertCircle className="h-3 w-3" /> Đang có sách
                        </span>
                      ) : (
                        <span className="text-xs font-medium text-gray-400 bg-gray-50 px-2 py-1 rounded-md border border-gray-100 inline-block">Trống</span>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-2">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="text-blue-600 hover:bg-blue-50 border-blue-200"
                          onClick={() => handleOpenEditModal(category)}
                          disabled={deleteCategoryMutation.isPending}
                        >
                          <Edit className="h-4 w-4 mr-1" /> Sửa
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          disabled={inUse || deleteCategoryMutation.isPending}
                          className={`${inUse ? 'opacity-40 cursor-not-allowed bg-gray-50' : 'text-red-600 hover:bg-red-50 border-red-200 shadow-sm'}`}
                          onClick={() => handleDeleteCategory(category.id, category.name)}
                        >
                          {isDeleting ? (
                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-red-600 border-t-transparent mr-1" />
                          ) : (
                            <Trash2 className="h-4 w-4 mr-1" />
                          )}
                          {isDeleting ? "Đang xóa..." : "Xóa"}
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="h-32 text-center text-gray-500">
                  Không tìm thấy thể loại nào phù hợp với từ khóa "{searchTerm}"
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <CategoryModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        category={selectedCategory}
        mode={modalMode}
      />
    </div>
  );
};