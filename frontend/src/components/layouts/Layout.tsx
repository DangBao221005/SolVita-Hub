import { Outlet } from "react-router-dom";
import { NavbarComponent } from "./Navbar";

interface LayoutProps {
  children?: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    /* 1. h-screen: Ép chiều cao đúng bằng màn hình.
       2. overflow-hidden: Chặn không cho toàn bộ trang bị cuộn lung tung.
    */
    <div className="flex flex-col w-full h-screen overflow-hidden bg-slate-50">
      <NavbarComponent />
      
      {/* 3. flex-1: Chiếm toàn bộ phần còn lại dưới Navbar.
          4. overflow-y-auto: CHÌA KHÓA ĐÂY NÈ! Chỉ cho phép nội dung bên trong này được cuộn.
      */}
      <main className="flex-1 w-full overflow-y-auto px-4 py-2">
        <div className="container mx-auto">
          {children || <Outlet />}
        </div>
      </main>
    </div>
  );
};