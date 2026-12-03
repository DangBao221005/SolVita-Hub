import { useState, useMemo } from "react";
import { BookOpen, Search, Filter, Plus } from "lucide-react";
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

// Import các hook và component liên quan
import { useGetAllBook } from "@/services/hooks/useBook";
import { useGetAllCategory } from "@/services/hooks/useCategory";
import { BookModal } from "@/components/modals/BookModal";
import type { TBookRes } from "@/types/book";

export const Dashboard = () => {

  // ==================== PHẦN KHAI BÁO STATE ====================
  // Nhiệm vụ: Quản lý các trạng thái của component (tìm kiếm, lọc, modal, sách đang chọn)
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<TBookRes | null>(null);
  const [bookModalMode, setBookModalMode] = useState<"create" | "edit">(
    "create"
  );

  // ==================== PHẦN LẤY DỮ LIỆU TỪ SERVER ====================
  // Nhiệm vụ: Gọi API lấy danh sách sách và thể loại
  const { data: books = [], isLoading: loading } = useGetAllBook();
  const { data: categories = [] } = useGetAllCategory();

  // ==================== PHẦN LỌC DỮ LIỆU SÁCH ====================
  // Nhiệm vụ: Lọc sách theo từ khóa tìm kiếm và trạng thái (Sẵn sàng, Sắp hết, Hết sách)
  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      // 1. Logic tìm kiếm theo chữ
      const matchesSearch =
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.category.name.toLowerCase().includes(searchTerm.toLowerCase());

      // 2. Logic bộ lọc theo trạng thái - ĐÃ SỬA TẠI ĐÂY
      let matchesStatus = true;

      if (statusFilter === "available") {
        // Sẵn sàng: Còn từ 3 quyển trở lên
        matchesStatus = book.available_quantity >= 3;
      } else if (statusFilter === "warning") {
        // Sắp hết: Còn 1 hoặc 2 quyển (Đúng như Bảo mong muốn)
        matchesStatus = book.available_quantity > 0 && book.available_quantity <= 2;
      } else if (statusFilter === "out") {
        // Hết sách: Số lượng bằng 0
        matchesStatus = book.available_quantity === 0;
      }

      return matchesSearch && matchesStatus;
    });
  }, [books, searchTerm, statusFilter]);

  // ==================== HÀM HỖ TRỢ HIỂN THỊ TRẠNG THÁI ====================
  // Nhiệm vụ: Trả về màu sắc và chữ hiển thị trạng thái theo số lượng sách còn lại
  const getStatusColor = (available: number) => {
    if (available === 0) return "text-red-600 bg-red-50";
    if (available <= 2) return "text-orange-600 bg-orange-50";
    return "text-green-600 bg-green-50";
  };

  const getStatusText = (available: number) => {
    if (available === 0) return "Hết sách";
    if (available <= 2) return "Sắp hết";
    return "Sẵn sàng";
  };

  // ==================== CÁC HÀM XỬ LÝ SỰ KIỆN ====================
  // Nhiệm vụ: Xử lý mở modal thêm sách, sửa sách và đóng modal
  const handleAddBook = () => {
    setBookModalMode("create");
    setSelectedBook(null);
    setIsBookModalOpen(true);
  };

  const handleEditBook = (book: TBookRes) => {
    setBookModalMode("edit");
    setSelectedBook(book);
    setIsBookModalOpen(true);
  };

  const handleCloseBookModal = () => {
    setIsBookModalOpen(false);
    setSelectedBook(null);
  };

  // ==================== PHẦN HIỂN THỊ LOADING ====================
  // Nhiệm vụ: Hiển thị màn hình loading khi đang lấy dữ liệu sách
  if (loading) {
    return (
      <div className="w-full flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-gray-600">Đang tải dữ liệu sách...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-8">
      {/* ==================== HEADER ==================== */}
      {/* Nhiệm vụ: Tiêu đề trang và nút thêm sách mới */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Danh sách sách</h1>
              <p className="text-gray-600">
                Quản lý và xem toàn bộ thông tin sách trong hệ thống
              </p>
            </div>
          </div>

          <Button
            variant="secondary"
            className="hover:cursor-pointer"
            onClick={handleAddBook}
          >
            <Plus className="h-4 w-4" />
            Thêm sách mới
          </Button>
        </div>

        {/* ==================== SEARCH VÀ FILTER ==================== */}
        {/* Nhiệm vụ: Ô tìm kiếm và dropdown lọc theo trạng thái */}
        <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Tìm kiếm sách..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex items-center gap-2 border rounded-md px-3 py-2 bg-white">
            <Filter className="h-4 w-4 text-gray-500" />
            <select
              className="text-sm font-medium focus:outline-none cursor-pointer bg-transparent"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="available">Sẵn sàng</option>
              <option value="warning">Sắp hết</option>
              <option value="out">Hết sách</option>
            </select>
          </div>
        </div>
      </div>

      {/* ==================== THỐNG KÊ (STATS CARDS) ==================== */}
      {/* Nhiệm vụ: Hiển thị 4 thẻ thống kê: Tổng sách, Có sẵn, Đang mượn, Số thể loại */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Tổng số sách</p>
              <p className="text-2xl font-bold text-gray-900">{books.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Có sẵn để mượn
              </p>
              <p className="text-2xl font-bold text-green-600">
                {books.reduce((sum, book) => sum + book.available_quantity, 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Đang được mượn
              </p>
              <p className="text-2xl font-bold text-orange-600">
                {books.reduce(
                  (sum, book) =>
                    sum + (book.quantity - book.available_quantity),
                  0
                )}
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Thể loại</p>
              <p className="text-2xl font-bold text-purple-600">
                {categories.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* ==================== BẢNG DANH SÁCH SÁCH ==================== */}
      {/* Nhiệm vụ: Hiển thị bảng danh sách sách đã lọc, kèm nút sửa */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Danh sách tất cả sách</h2>
          <p className="text-sm text-gray-600">
            Hiển thị {filteredBooks.length} mục từ tổng số {books.length} mục
          </p>
        </div>

        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead className="font-semibold">Tên sách</TableHead>
              <TableHead className="font-semibold">Tác giả</TableHead>
              <TableHead className="font-semibold">Thể loại</TableHead>
              <TableHead className="font-semibold">Năm xuất bản</TableHead>
              <TableHead className="font-semibold text-center">
                Tổng số lượng
              </TableHead>
              <TableHead className="font-semibold text-center">
                Có sẵn
              </TableHead>
              <TableHead className="font-semibold text-center">
                Trạng thái
              </TableHead>
              <TableHead className="font-semibold text-center">
                Thao tác
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredBooks.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8">
                  <div className="flex flex-col items-center gap-2">
                    <BookOpen className="h-12 w-12 text-gray-300" />
                    <p className="text-gray-500">Không tìm thấy dữ liệu sách</p>
                    {(searchTerm || statusFilter !== "all") && (
                      <p className="text-sm text-gray-400">
                        Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc của bạn
                      </p>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredBooks.map((book) => (
                <TableRow key={book.id} className="hover:bg-gray-50">
                  <TableCell>
                    <div>
                      <p className="font-medium text-gray-900">{book.title}</p>
                      <p className="text-sm text-gray-500">ID: {book.id}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-700">{book.author}</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {book.category.name}
                    </span>
                  </TableCell>
                  <TableCell className="text-gray-700">{book.year}</TableCell>
                  <TableCell className="text-center font-medium">
                    {book.quantity}
                  </TableCell>
                  <TableCell className="text-center font-medium">
                    {book.available_quantity}
                  </TableCell>
                  <TableCell className="text-center">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                        book.available_quantity,
                      )}`}
                    >
                      {getStatusText(book.available_quantity)}
                    </span>
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 px-3"
                        onClick={() => handleEditBook(book)}
                      >
                        Sửa
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* ==================== MODAL THÊM / SỬA SÁCH ==================== */}
      {/* Nhiệm vụ: Hiển thị popup thêm hoặc sửa sách */}
      <BookModal
        isOpen={isBookModalOpen}
        onClose={handleCloseBookModal}
        book={selectedBook}
        mode={bookModalMode}
      />
    </div>
  );
};