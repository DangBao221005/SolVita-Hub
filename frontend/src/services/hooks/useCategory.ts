import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import useToast from "./useToast";
import type { TCategoryRes } from "@/types/category";
import {
  fetchGetCategoryList,
  fetchCreateCategory,
  fetchUpdateCategory,
  fetchDeleteCategory, // Bảo nhớ thêm hàm này vào category.service.ts nhé
} from "../category.service";
import { querykey } from "@/constants/query-key";

export const useGetAllCategory = () => {
  const navigate = useNavigate();
  return useQuery<TCategoryRes[], Error>({
    queryKey: [querykey.GET_ALL_CATEGORY],
    queryFn: async () => {
      const response = await fetchGetCategoryList();
      if (response.status === "success") {
        return response.data;
      } else {
        navigate("/");
      }
      throw new Error(response.message || "Không thể lấy danh sách thể loại");
    },
    staleTime: 60000,
    refetchOnWindowFocus: false,
  });
};

export const useCreateCategory = () => {
  const queryClient = useQueryClient();
  const { setToastAlert } = useToast();

  return useMutation({
    mutationFn: fetchCreateCategory,
    onSuccess: (response) => {
      if (response.status === "success") {
        setToastAlert({ type: "success", message: "Thêm thể loại thành công" });
        queryClient.invalidateQueries({ queryKey: [querykey.GET_ALL_CATEGORY] });
      } else {
        setToastAlert({ type: "error", message: response.message || "Lỗi khi thêm" });
      }
    },
  });
};

export const useUpdateCategory = () => {
  const queryClient = useQueryClient();
  const { setToastAlert } = useToast();

  return useMutation({
    mutationFn: fetchUpdateCategory,
    onSuccess: (response) => {
      if (response.status === "success") {
        setToastAlert({ type: "success", message: "Cập nhật thành công" });
        queryClient.invalidateQueries({ queryKey: [querykey.GET_ALL_CATEGORY] });
      }
    },
  });
};

// --- HOOK XÓA MỚI THÊM ---
export const useDeleteCategory = () => {
  const queryClient = useQueryClient();
  const { setToastAlert } = useToast();

  return useMutation({
    mutationFn: fetchDeleteCategory,
    onSuccess: (response) => {
      if (response.status === "success") {
        setToastAlert({ type: "success", message: "Đã xóa thể loại vĩnh viễn" });
        queryClient.invalidateQueries({ queryKey: [querykey.GET_ALL_CATEGORY] });
      } else {
        setToastAlert({ type: "error", message: response.message || "Không thể xóa" });
      }
    },
    onError: () => {
      setToastAlert({ type: "error", message: "Lỗi kết nối hệ thống khi xóa" });
    },
  });
};