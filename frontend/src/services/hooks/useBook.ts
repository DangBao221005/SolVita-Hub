// 1. Third-party libraries
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

// 2. Custom hooks
import useToast from "./useToast";

// 4. Type
import type { TypeDataAPI } from "../../types/api";
import type { TBookRes, TBookCreate, TBookUpdate } from "@/types/book";

// 5. API functions
import {
  fetchGetBookList,
  fetchCreateBook,
  fetchUpdateBook,
} from "../book.service";

// 6. Constants
import { querykey } from "@/constants/query-key";

// ==================== HOOK LẤY DANH SÁCH SÁCH ====================
// Nhiệm vụ: Lấy toàn bộ danh sách sách từ server bằng React Query
export const useGetAllBook = () => {
  const navigate = useNavigate();
  return useQuery<TBookRes[], Error>({
    queryKey: [querykey.GET_ALL_BOOK],
    queryFn: async () => {
      const response = await fetchGetBookList();
      if (response.status === "success") {
        return response.data;
      } else {
        navigate("/");
      }
      throw new Error(response.message || "Không thể lấy danh sách sách");
    },
    staleTime: 60000,
    refetchOnWindowFocus: false,
  });
};

// ==================== HOOK TẠO SÁCH MỚI ====================
// Nhiệm vụ: Xử lý tạo sách mới, hiển thị toast và làm mới danh sách
export const useCreateBook = () => {
  const queryClient = useQueryClient();
  const { setToastAlert } = useToast();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: fetchCreateBook,
    onSuccess: (response) => {
      if (response.status === "success") {
        setToastAlert({ type: "success", message: "Thêm sách thành công" });
        queryClient.invalidateQueries({ queryKey: [querykey.GET_ALL_BOOK] });
      } else {
        // Check if it's an access denied error
        if (response.message === "Access denied") {
          localStorage.clear();
          navigate("/");
          return;
        }
        setToastAlert({
          type: "error",
          message: response.message || "Có lỗi xảy ra khi thêm sách",
        });
      }
    },
    onError: (error: any) => {
      // Handle axios error with access denied message
      if (error.response?.data?.message === "Access denied") {
        localStorage.clear();
        navigate("/");
        return;
      }
      setToastAlert({
        type: "error",
        message: "Có lỗi xảy ra khi thêm sách",
      });
      console.error("Tạo sách bị lỗi:", error);
    },
  });
};

// ==================== HOOK CẬP NHẬT SÁCH ====================
// Nhiệm vụ: Xử lý cập nhật sách, hiển thị toast và làm mới danh sách
export const useUpdateBook = () => {
  const queryClient = useQueryClient();
  const { setToastAlert } = useToast();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: fetchUpdateBook,
    onSuccess: (response) => {
      if (response.status === "success") {
        setToastAlert({
          type: "success",
          message: "Cập nhật thông tin sách thành công",
        });
        queryClient.invalidateQueries({ queryKey: [querykey.GET_ALL_BOOK] });
      } else {
        // Check if it's an access denied error
        if (response.message === "Truy cập bị từ chối") {
          localStorage.clear();
          navigate("/");
          return;
        }
        setToastAlert({
          type: "error",
          message: response.message || "Có lỗi xảy ra khi cập nhật sách",
        });
      }
    },
    onError: (error: any) => {
      // Handle axios error with access denied message
      if (error.response?.data?.message === "Truy cập bị từ chối") {
        localStorage.clear();
        navigate("/");
        return;
      }
      setToastAlert({
        type: "error",
        message: "Có lỗi xảy ra khi cập nhật sách",
      });
      console.error("Cập nhật sách bị lỗi:", error);
    },
  });
};
