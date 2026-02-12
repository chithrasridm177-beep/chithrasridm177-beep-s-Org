
import React from 'react';
import { LogOut, User as UserIcon, Bell, Menu, X } from 'lucide-react';
import { User, UserRole } from '../types';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-50 glass-morphism shadow-sm px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-500 rounded-xl flex items-center justify-center text-white shadow-lg rotate-3">
          <span className="font-bold text-xl">E</span>
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-bold tracking-tight text-slate-800 leading-none">EduVantage</span>
          <span className="text-[10px] uppercase font-bold text-purple-600 tracking-widest">LMS Platform</span>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-6">
        {user ? (
          <>
            <div className="flex items-center gap-3 bg-white/50 px-4 py-2 rounded-full border border-slate-100">
              <div className="relative">
                <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full bg-slate-200" />
                <div className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${user.role === UserRole.ADMIN ? 'bg-amber-400' : 'bg-green-400'}`}></div>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-sm font-semibold text-slate-700 leading-tight">{user.name}</span>
                <span className="text-[10px] text-slate-500 font-medium uppercase">{user.role}</span>
              </div>
            </div>
            <button className="p-2 text-slate-500 hover:text-purple-600 transition-colors">
              <Bell size={20} />
            </button>
            <button 
              onClick={onLogout}
              className="flex items-center gap-2 bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 px-4 py-2 rounded-full font-medium transition-all"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </>
        ) : (
          <button className="bg-purple-600 text-white px-6 py-2 rounded-full font-semibold shadow-md shadow-purple-200 hover:scale-105 transition-all active:scale-95">
            Sign In
          </button>
        )}
      </div>

      <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl p-6 flex flex-col gap-4 md:hidden border-t">
          {user ? (
            <>
              <div className="flex items-center gap-3 mb-2">
                <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full" />
                <div>
                  <div className="font-bold">{user.name}</div>
                  <div className="text-xs text-slate-500">{user.email}</div>
                </div>
              </div>
              <button className="w-full py-3 bg-purple-50 text-purple-700 rounded-xl font-bold">Dashboard</button>
              <button onClick={onLogout} className="w-full py-3 bg-rose-50 text-rose-700 rounded-xl font-bold">Logout</button>
            </>
          ) : (
            <button className="w-full py-3 bg-purple-600 text-white rounded-xl font-bold shadow-lg shadow-purple-200">Sign In</button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
