import React, { useState } from "react";
import { useGetCurrentBorrow, useReturnBook } from "@/services/hooks/useBorrow";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Loader2,
  BookOpen,
  RotateCcw,
  CheckCircle,
  AlertCircle,
  Clock,
} from "lucide-react";
import ReturnModal from "@/components/modals/ReturnModal";

const MyBorrows: React.FC = () => {
  const { data: borrows, isLoading, error } = useGetCurrentBorrow();
  const returnBookMutation = useReturnBook();
  const [selectedBorrow, setSelectedBorrow] = useState<{
    id: string;
    title: string;
  } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleReturnClick = (borrowId: string, bookTitle: string) => {
    setSelectedBorrow({ id: borrowId, title: bookTitle });
    setIsModalOpen(true);
  };

  const handleReturnConfirm = () => {
    if (selectedBorrow) {
      returnBookMutation.mutate({ borrow_id: selectedBorrow.id });
      setIsModalOpen(false);
      setSelectedBorrow(null);
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedBorrow(null);
  };

  // Cập nhật nhãn trạng thái có màu sắc và icon sinh động hơn
  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "borrowed":
        return (
          <Badge className="ml-2 bg-blue-100 text-blue-700 hover:bg-blue-100 border-blue-200 gap-1 font-medium">
            <Clock className="h-3 w-3" /> Đang mượn
          </Badge>
        );
      case "waiting_approve":
        return (
          <Badge className="ml-2 bg-yellow-100 text-yellow-700 hover:bg-yellow-100 border-yellow-200 gap-1 font-medium">
            <Clock className="h-3 w-3" /> Chờ duyệt
          </Badge>
        );
      case "returned":
        return (
          <Badge className="ml-2 bg-green-100 text-green-700 hover:bg-green-100 border-green-200 gap-1 font-medium">
            <CheckCircle className="h-3 w-3" /> Đã trả
          </Badge>
        );
      case "overdue":
        return (
          <Badge variant="destructive" className="ml-2 bg-red-100 text-red-700 hover:bg-red-100 border-red-200 gap-1 font-medium">
            <AlertCircle className="h-3 w-3" /> Quá hạn
          </Badge>
        );
      default:
        return <Badge variant="secondary" className="ml-2">{status}</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Đang tải danh sách mượn của Bảo...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Lỗi</h2>
          <p className="text-gray-600">{error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Sách đang mượn
        </h1>
        <p className="text-gray-600">
          Bạn đang mượn <span className="font-bold text-blue-600">{borrows?.length || 0}</span> cuốn sách.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Danh sách mượn của tôi
          </h2>
          <p className="text-sm text-gray-600">
            Hiển thị thông tin các lần mượn sách
          </p>
        </div>

        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50/50">
              <TableHead className="font-semibold text-gray-700">Tên sách</TableHead>
              <TableHead className="font-semibold text-gray-700">Ngày mượn</TableHead>
              <TableHead className="font-semibold text-gray-700">Hạn trả</TableHead>
              <TableHead className="font-semibold text-gray-700">Ngày trả</TableHead>
              <TableHead className="font-semibold text-center text-gray-700">
                Trạng thái
              </TableHead>
              <TableHead className="font-semibold text-center text-gray-700">
                Thao tác
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {borrows?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-16">
                  <div className="flex flex-col items-center gap-3">
                    <BookOpen className="h-12 w-12 text-gray-300" />
                    <p className="text-gray-500 font-medium text-lg">Bảo chưa mượn cuốn sách nào cả!</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              borrows?.map((borrow) => (
                <TableRow key={borrow.borrow_id} className="hover:bg-gray-50/80 transition-colors">
                  <TableCell>
                    <div>
                      <p className="font-bold text-gray-800">{borrow.book}</p>
                      <p className="text-[10px] text-gray-400 font-mono italic uppercase">ID: {borrow.borrow_id}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-600 text-sm">{formatDate(borrow.borrow_date)}</TableCell>
                  <TableCell className={`text-sm font-medium ${borrow.status === 'overdue' ? 'text-red-600' : 'text-gray-600'}`}>
                    {formatDate(borrow.due_date)}
                  </TableCell>
                  <TableCell className="text-gray-600 text-sm italic">
                    {borrow.return_date ? formatDate(borrow.return_date) : "-"}
                  </TableCell>
                  <TableCell className="text-center">
                    {getStatusBadge(borrow.status)}
                  </TableCell>
                  <TableCell className="text-center">
                    {(borrow.status === "borrowed" || borrow.status === "overdue") && (
                      <Button
                        onClick={() => handleReturnClick(borrow.borrow_id, borrow.book)}
                        disabled={returnBookMutation.isPending}
                        variant="default"
                        size="sm"
                        className="h-8 px-4 bg-blue-600 hover:bg-blue-700 shadow-sm"
                      >
                        <RotateCcw className="mr-2 h-4 w-4" />
                        Trả sách
                      </Button>
                    )}
                    {borrow.status === "waiting_approve" && (
                      <div className="inline-flex items-center gap-1.5 text-yellow-600 font-bold text-xs uppercase italic">
                        <Clock className="h-4 w-4" />
                        Đang chờ duyệt...
                      </div>
                    )}
                    {borrow.status === "returned" && (
                      <div className="inline-flex items-center gap-1.5 text-green-600 font-bold text-xs uppercase">
                        <CheckCircle className="h-4 w-4" />
                        Hoàn tất
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <ReturnModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onConfirm={handleReturnConfirm}
        bookTitle={selectedBorrow?.title || ""}
        borrowId={selectedBorrow?.id || ""}
        isLoading={returnBookMutation.isPending}
      />
    </div>
  );
};

export default MyBorrows;