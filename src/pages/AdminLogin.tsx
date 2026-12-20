import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { authService } from '../services/AuthService';

const AdminLogin: React.FC = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (authService.login(password)) {
      navigate('/adminpage');
    } else {
      setError(true);
      setTimeout(() => setError(false), 3000);
    }
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-[#050505] font-sans text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px]" />
      
      <div className="relative w-full max-w-md p-12 bg-white/[0.02] border border-white/5 rounded-[40px] backdrop-blur-3xl animate-in fade-in zoom-in duration-700">
        <div className="flex flex-col items-center text-center space-y-8">
          <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center text-accent">
            <Lock size={32} />
          </div>
          
          <div className="space-y-2">
            <h1 className="text-3xl font-display font-bold tracking-tight">Admin Portal</h1>
            <p className="text-white/40 text-[10px] font-bold uppercase tracking-[4px]">Anaconda Labs</p>
          </div>

          <form onSubmit={handleLogin} className="w-full space-y-6">
            <div className="relative group">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Admin Password"
                className={`w-full bg-white/5 border ${error ? 'border-red-500/50' : 'border-white/10 group-hover:border-white/20'} rounded-2xl px-6 py-4 text-center text-sm outline-none transition-all placeholder:text-white/10`}
                autoFocus
              />
              {error && (
                <p className="absolute -bottom-6 left-0 right-0 text-[8px] font-bold uppercase tracking-widest text-red-500 animate-in slide-in-from-top-2">
                  Access Denied. Please try again.
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-white text-black hover:bg-accent hover:text-white py-4 rounded-2xl flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-widest transition-all group"
            >
              Authorize Access
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="pt-8 flex items-center gap-2 opacity-20">
            <ShieldCheck size={12} />
            <span className="text-[8px] font-bold uppercase tracking-widest">Secure Terminal Session</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
