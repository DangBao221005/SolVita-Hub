// 1. Third-party libraries
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

// 2. Custom hooks
import useToast from "./useToast";

// 4. Type
import type { TypeDataAPI } from "../../types/api";
import type {
  TActiveBorrowResponse,
  TReturnBorrowResponse,
  TBorrowBookRequest,
  TBorrowBookResponse,
  TReturnBookRequest,
  TReturnBookResponse,
} from "@/types/borrow";

// 5. API functions
import {
  fetchGetActiveBorrowList,
  fetchPutApproveReturn,
  fetchBorrowBook,
  fetchReturnBook,
  fetchGetCurrentBorrow,
} from "../borrow.service";

// 6. Constants
import { querykey } from "@/constants/query-key";

export const useGetActiveBorrow = () => {
  const navigate = useNavigate();
  return useQuery<TActiveBorrowResponse[], Error>({
    queryKey: [querykey.GET_ACTIVE_BORROW],
    queryFn: async () => {
      const response = await fetchGetActiveBorrowList();
      if (response.status === "success") {
        return response.data;
      } else {
        navigate("/");
      }
      throw new Error(response.message || "Không thể lấy danh sách mượn sách");
    },
    staleTime: 60000,
    refetchOnWindowFocus: false,
  });
};

export const useGetCurrentBorrow = () => {
  const navigate = useNavigate();
  // Lấy tên người dùng hiện tại để làm khóa phân biệt dữ liệu
  const currentUserName = localStorage.getItem("name");

  return useQuery<TActiveBorrowResponse[], Error>({
    // Thêm currentUserName vào key để React Query tự động tải lại khi đổi người dùng
    queryKey: [querykey.GET_CURRENT_BORROW, currentUserName],
    queryFn: async () => {
      const response = await fetchGetCurrentBorrow();
      if (response.status === "success") {
        return response.data;
      } else {
        navigate("/");
      }
      throw new Error(response.message || "Không thể lấy danh sách mượn sách");
    },
    staleTime: 0, // Đặt về 0 để luôn kiểm tra dữ liệu mới nhất
    refetchOnWindowFocus: true,
  });
};

export const useApproveReturn = () => {
  const queryClient = useQueryClient();
  const { setToastAlert } = useToast();


  return useMutation<TypeDataAPI<TReturnBorrowResponse>, Error, string>({
    mutationFn: fetchPutApproveReturn,
    onSuccess: (response) => {
      if (response.status === "success") {
        setToastAlert({
          type: "success",
          message: "Phê duyệt trả sách thành công",
        });
        queryClient.invalidateQueries({
          queryKey: [querykey.GET_ACTIVE_BORROW],
        });
      } else {
        setToastAlert({
          type: "error",
          message: response.message || "Có lỗi xảy ra khi phê duyệt trả sách",
        });
      }
    },
    onError: (error) => {
      setToastAlert({
        type: "error",
        message: "Có lỗi xảy ra khi phê duyệt trả sách",
      });
      console.error("Phê duyệt trả sách bị lỗi:", error);
    },
  });
};

export const useBorrowBook = () => {
  const queryClient = useQueryClient();
  const { setToastAlert } = useToast();


  return useMutation<
    TypeDataAPI<TBorrowBookResponse>,
    Error,
    TBorrowBookRequest
  >({
    mutationFn: fetchBorrowBook,
    onSuccess: (response) => {
      if (response.status === "success") {
        setToastAlert({
          type: "success",
          message: "Mượn sách thành công",
        });
        queryClient.invalidateQueries({
          queryKey: [querykey.GET_ALL_BOOK],
        });
      } else {
        setToastAlert({
          type: "error",
          message: response.message || "Có lỗi xảy ra khi mượn sách",
        });
      }
    },
    onError: (error: any) => {
      setToastAlert({
        type: "error",
        message: "Có lỗi xảy ra khi mượn sách",
      });
      console.error("Mượn sách bị lỗi:", error);
    },
  });
};

export const useReturnBook = () => {
  const queryClient = useQueryClient();
  const { setToastAlert } = useToast();
  

  return useMutation<
    TypeDataAPI<TReturnBookResponse>,
    Error,
    TReturnBookRequest
  >({
    mutationFn: fetchReturnBook,
    onSuccess: (response) => {
      if (response.status === "success") {
        setToastAlert({
          type: "success",
          message:
            "Yêu cầu trả sách đã được gửi thành công. Đang chờ duyệt từ quản trị viên.",
        });
        queryClient.invalidateQueries({
          queryKey: [querykey.GET_CURRENT_BORROW],
        });
      } else {
        setToastAlert({
          type: "error",
          message:
            response.message ||
            "Có lỗi xảy ra khi gửi yêu cầu trả sách",
        });
      }
    },
    onError: (error: any) => {
      setToastAlert({
        type: "error",
        message: "Có lỗi xảy ra khi gửi yêu cầu trả sách",
      });
      console.error("Gửi yêu cầu trả sách bị lỗi:", error);
    },
  });
};