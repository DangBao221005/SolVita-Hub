import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Lock, ArrowRight, Eye, EyeOff, Mail } from "lucide-react";
import { handleLogin } from "@/services/auth/functions/handle-auth";

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showError, setShowError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setShowError(true);
      return;
    }
    setShowError(false);

    const loginData = { email, password };
    await handleLogin(loginData, navigate);
  };

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-cyan-50 flex items-center justify-center p-4 font-sans overflow-hidden">
      <div className="w-full max-w-md flex flex-col items-center">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full overflow-hidden shadow-xl shadow-indigo-200 mb-3 transform hover:rotate-6 transition-transform duration-300 border-4 border-white bg-white">
            <img 
              src="/logo_web.png" 
              alt="SolVita Hub Logo"
              className="w-full h-full object-cover" 
            />
          </div>
          <h1 className="text-3xl font-black text-indigo-950 tracking-tight leading-none">
            SolVita <span className="text-cyan-600">Hub</span>
          </h1>
          <p className="text-slate-500 mt-2 text-sm font-medium italic">Chào mừng bạn đến với thư viện của chúng tôi!</p>
        </div>

        {/* Card */}
        <div className="w-full bg-white/80 backdrop-blur-xl p-7 rounded-3xl shadow-2xl shadow-indigo-100 border border-white">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest ml-1">Email</label>
              <div className="relative group">
                <Mail className="absolute left-3 top-3 w-4.5 h-4.5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <Input
                  type="email"
                  placeholder="name@example.com"
                  className="pl-10 h-10 bg-slate-50/50 border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest ml-1">Mật khẩu</label>
              <div className="relative group">
                <Lock className="absolute left-3 top-3 w-4.5 h-4.5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="pl-10 pr-10 h-10 bg-slate-50/50 border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-indigo-500"
                >
                  {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                </button>
              </div>
              {showError && !password && (
                <p className="text-[10px] text-red-500 font-bold flex items-center gap-1 mt-1">
                  Vui lòng nhập mật khẩu Bảo nhé!
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl mt-2 transition-all duration-300 shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 group"
            >
              <span className="text-sm">Đăng nhập ngay</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>

          <div className="mt-5 text-center border-t border-slate-100 pt-4">
            <p className="text-xs text-slate-500 font-medium">
              Chưa có tài khoản?{" "}
              <button
                onClick={() => navigate("/register")}
                className="text-indigo-600 font-bold hover:text-cyan-600 transition-colors"
              >
                Tạo tài khoản mới
              </button>
            </p>
          </div>
        </div>

        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-6">
          © 2026 SolVita Hub - Nhóm Full Lớp 1
        </p>
      </div>
    </div>
  );
};