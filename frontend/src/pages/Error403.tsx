import { Shield, ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export const Error403 = () => {
  const navigate = useNavigate();

  return (
    <div className=" mx-auto min-h-screen flex items-center justify-center px-4">
      <div className=" bg-white rounded-xl shadow-lg p-8 text-center">
        <div className="flex justify-center  mb-6">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
            <Shield className="w-10 h-10 text-red-600" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          403 - Truy cập bị từ chối
        </h1>

        <p className="text-gray-600 mb-8 leading-relaxed">
          Xin lỗi, bạn không có quyền truy cập vào trang này. Trang này chỉ dành riêng cho quản trị viên.
        </p>

        <div className="space-y-4">
          <Button
            onClick={() => navigate("/dashboard")}
            className="w-full flex items-center justify-center gap-2 h-12"
          >
            <ArrowLeft className="w-5 h-5" />
            Quay lại Trang chủ
          </Button>

          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="w-full h-12 flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            Đi đến trang Đăng nhập
          </Button>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Nếu bạn cho rằng đây là một lỗi hệ thống, vui lòng liên hệ với quản trị viên.
          </p>
        </div>
      </div>
    </div>
  );
};
