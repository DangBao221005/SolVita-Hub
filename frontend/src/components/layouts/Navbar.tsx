import { useNavigate, useLocation } from "react-router-dom";
import { LogOut, UserCircle2 } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

import { Button } from "../ui/button";
import { handleLogout } from "@/services/auth/functions/handle-logout";

interface NavigationItem {
  name: string;
  path: string;
}

export const NavbarComponent = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const name = localStorage.getItem("name");
  const role = localStorage.getItem("role");

  let navigation: NavigationItem[] = [];
  if (role === "admin") {
    navigation = [
      { name: "Bảng điều khiển", path: "/admin/dashboard" },
      { name: "Thể loại sách", path: "/admin/manage-category" },
      { name: "Quản lý mượn trả", path: "/admin/manage-borrow" },
    ];
  } else if (role === "borrower") {
    navigation = [
      { name: "Kho sách", path: "/user/dashboard" },
      { name: "Sách của tôi", path: "/user/my-borrows" },
    ];
  }

  const onLogout = () => {
    queryClient.clear();
    handleLogout(navigate);
  };

  return (
    <nav className="w-full bg-white/95 backdrop-blur-sm border-b border-indigo-100 shadow-sm sticky top-0 z-50">
      <div className="mx-auto px-8 py-2.5">
        <div className="flex items-center">
          
          {/* Logo Section - Giữ cố định bên trái */}
          <div 
            className="flex items-center gap-3.5 group cursor-pointer shrink-0" 
            onClick={() => {
              if (role === "admin") navigate("/admin/dashboard");
              else if (role === "borrower") navigate("/user/dashboard");
              else navigate("/");
            }}
          >
            <div className="flex items-center justify-center w-10 h-10 bg-white rounded-xl shadow-indigo-100 shadow-lg transform group-hover:-rotate-3 transition-transform overflow-hidden border border-indigo-50">
              <img 
                src="/logo_web.png" 
                alt="SolVita Hub Logo"
                className="w-full h-full object-cover" 
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-indigo-950 leading-tight">
                SolVita <span className="text-cyan-600 font-bold">Hub</span>
              </span>
              <span className="text-[9px] uppercase tracking-widest text-indigo-400 font-semibold">
                Quản Lý Thư Viện Thông Minh
              </span>
            </div>
          </div>

          {/* MENU ĐIỀU HƯỚNG - ĐÃ CĂN CHÍNH GIỮA TUYỆT ĐỐI */}
          <div className="flex-1 flex justify-center items-center gap-x-4">
            {navigation.map((item) => {
               const isActive = location.pathname === item.path;
               
               return (
                <button
                  key={item.name}
                  onClick={() => navigate(item.path)}
                  className={`text-sm font-bold px-5 py-2 transition-all duration-300 rounded-full ${
                    isActive
                      ? "text-indigo-700 bg-indigo-100/60 shadow-sm"
                      : "text-slate-500 hover:text-indigo-600 hover:bg-indigo-50/50"
                  }`}
                >
                  {item.name}
                </button>
               )
            })}
          </div>

          {/* User Info & Logout - Giữ cố định bên phải */}
          <div className="flex items-center gap-5 shrink-0">
            <div className="hidden sm:flex items-center gap-3 px-3.5 py-1.5 bg-indigo-50/50 rounded-full border border-indigo-100">
              <UserCircle2 className="w-4.5 h-4.5 text-indigo-500" />
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-bold text-indigo-300 uppercase leading-none tracking-tight">
                   {role === 'admin' ? 'Quyền: Admin' : 'Quyền: Người Mượn'}
                </span>
                <span className="text-xs font-bold text-indigo-950 leading-tight">{name || "Khách"}</span>
              </div>
            </div>

            <Button
              onClick={onLogout}
              variant="ghost"
              className="flex items-center gap-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-all font-semibold h-8.5 px-3.5"
            >
              <LogOut className="h-4.5 w-4.5" />
              <span className="text-xs">Thoát</span>
            </Button>
          </div>

        </div>
      </div>
    </nav>
  );
};