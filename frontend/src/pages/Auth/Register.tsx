import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { User, Lock, Mail, ArrowRight, Eye, EyeOff } from "lucide-react";
import { handleRegister } from "@/services/auth/functions/handle-auth";

export const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showError, setShowError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !name) {
      setShowError(true);
      return;
    }
    setShowError(false);

    const userData = { name, email, password };
    await handleRegister(userData, navigate);
  };

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-cyan-50 flex items-center justify-center p-4 font-sans overflow-hidden">
      <div className="w-full max-w-md flex flex-col items-center">
        {/* Header */}
        <div className="text-center mb-5">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full overflow-hidden shadow-xl shadow-indigo-100 mb-3 border-4 border-white bg-white">
            <img 
              src="/logo_web.png" 
              alt="SolVita Hub Logo"
              className="w-full h-full object-cover" 
            />
          </div>
          <h1 className="text-2xl font-black text-indigo-950 tracking-tight leading-none">
            Gia nhập <span className="text-cyan-600">SolVita Hub</span>
          </h1>
          <p className="text-slate-500 mt-1.5 text-xs font-medium">Tham gia hệ thống quản lý thư viện của chúng tôi</p>
        </div>

        <div className="w-full bg-white/90 p-7 rounded-3xl shadow-2xl shadow-indigo-100 border border-slate-50">
          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5" autoComplete="off">
            {/* Họ và tên */}
            <div className="space-y-1">
              <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-1">Họ và tên</label>
              <div className="relative group">
                <User className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400 group-focus-within:text-indigo-500" />
                <Input
                  placeholder="Ví dụ: Nguyễn Đăng Bảo"
                  className="pl-10 h-10 bg-slate-50 border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="new-name"
                />
              </div>
            </div>

            {/* Email - Thêm autoComplete="new-password" để đánh lừa trình duyệt */}
            <div className="space-y-1">
              <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-1">Email</label>
              <div className="relative group">
                <Mail className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400 group-focus-within:text-indigo-500" />
                <Input
                  type="email"
                  placeholder="Ví dụ: bao@example.com"
                  className="pl-10 h-10 bg-slate-50 border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="new-email"
                />
              </div>
            </div>

            {/* Mật khẩu - Dùng "new-password" để trình duyệt không tự điền pass cũ */}
            <div className="space-y-1">
              <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-1">Mật khẩu</label>
              <div className="relative group">
                <Lock className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-400 group-focus-within:text-indigo-500" />
                <Input
                  type={showPassword ? "text" : "password"}
                  className="pl-10 pr-10 h-10 bg-slate-50 border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-indigo-500"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl mt-3 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2 group"
            >
              <span className="text-sm">Đăng ký thành viên</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>

          <div className="mt-5 text-center">
            <p className="text-xs text-slate-500 font-medium">
              Đã có tài khoản rồi?{" "}
              <button
                onClick={() => navigate("/")}
                className="text-indigo-600 font-bold hover:text-cyan-600"
              >
                Đăng nhập tại đây
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};