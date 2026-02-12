
import React, { useState } from 'react';
import { Mail, Lock, Shield, User as UserIcon, ArrowRight } from 'lucide-react';
import { User, UserRole } from '../types';
import { ADMIN_USER, DEFAULT_STUDENT } from '../constants';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [role, setRole] = useState<UserRole>(UserRole.STUDENT);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simplified logic: simulate login with predefined roles
    if (role === UserRole.ADMIN) {
      onLogin(ADMIN_USER);
    } else {
      onLogin(DEFAULT_STUDENT);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-br from-purple-600 via-blue-600 to-pink-500 skew-y-6 -translate-y-1/2 -z-10 opacity-90"></div>
      
      <div className="w-full max-w-lg animate-in zoom-in-95 duration-500">
        <div className="bg-white rounded-[40px] shadow-2xl p-10 relative border border-white/50 overflow-hidden">
          <div className="flex flex-col items-center text-center mb-10">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-purple-200 mb-6 scale-110">
              <span className="font-extrabold text-3xl">E</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Welcome Back!</h2>
            <p className="text-slate-500 font-medium">Please select your role and enter your details</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4 p-1 bg-slate-100 rounded-2xl">
              <button
                type="button"
                onClick={() => setRole(UserRole.STUDENT)}
                className={`flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${
                  role === UserRole.STUDENT ? 'bg-white text-purple-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <UserIcon size={18} />
                <span>Student</span>
              </button>
              <button
                type="button"
                onClick={() => setRole(UserRole.ADMIN)}
                className={`flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${
                  role === UserRole.ADMIN ? 'bg-white text-purple-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <Shield size={18} />
                <span>Admin</span>
              </button>
            </div>

            <div className="space-y-4">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-purple-600 transition-colors">
                  <Mail size={20} />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="block w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all font-medium"
                  placeholder="Email Address"
                />
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-purple-600 transition-colors">
                  <Lock size={20} />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="block w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all font-medium"
                  placeholder="Password"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-purple-200 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <span>Login as {role === UserRole.ADMIN ? 'Admin' : 'Student'}</span>
              <ArrowRight size={20} />
            </button>

            <div className="text-center mt-4">
              <span className="text-slate-500 font-medium">Don't have an account? </span>
              <button type="button" className="text-purple-600 font-bold hover:underline">Sign up</button>
            </div>
          </form>

          {/* Tips for demo */}
          <div className="mt-8 p-4 bg-purple-50 rounded-2xl border border-purple-100 flex gap-3 items-start">
            <div className="w-6 h-6 bg-purple-100 text-purple-600 rounded-full shrink-0 flex items-center justify-center text-xs font-bold">!</div>
            <p className="text-[11px] text-purple-700 font-medium leading-relaxed">
              Demo Access: Any email/password will work. Use the role switch above to toggle features.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
