
import React from 'react';
import { LayoutDashboard, BookOpen, UserCheck, GraduationCap, Settings, HelpCircle, FileText, ClipboardList } from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  role: UserRole;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ role, activeTab, onTabChange }) => {
  const adminLinks = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'courses', label: 'Manage Courses', icon: BookOpen },
    { id: 'users', label: 'Students', icon: UserCheck },
    { id: 'reports', label: 'Performance', icon: ClipboardList },
  ];

  const studentLinks = [
    { id: 'dashboard', label: 'My Learning', icon: LayoutDashboard },
    { id: 'browse', label: 'Browse Courses', icon: BookOpen },
    { id: 'assignments', label: 'Assignments', icon: FileText },
    { id: 'certificates', label: 'Certificates', icon: GraduationCap },
  ];

  const links = role === UserRole.ADMIN ? adminLinks : studentLinks;

  return (
    <aside className="w-64 flex-shrink-0 hidden lg:flex flex-col gap-8 p-6 border-r border-slate-200 min-h-[calc(100vh-80px)] bg-slate-50/50">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest px-4">Menu</span>
        <nav className="flex flex-col gap-1">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => onTabChange(link.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                activeTab === link.id
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-200'
                  : 'text-slate-600 hover:bg-white hover:text-purple-600 hover:shadow-sm'
              }`}
            >
              <link.icon size={20} className={activeTab === link.id ? 'text-white' : 'text-slate-400 group-hover:text-purple-600'} />
              <span className="font-semibold">{link.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="flex flex-col gap-2 mt-auto">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest px-4">Support</span>
        <nav className="flex flex-col gap-1">
          <button className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-white rounded-xl transition-all">
            <Settings size={20} className="text-slate-400" />
            <span className="font-semibold">Settings</span>
          </button>
          <button className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-white rounded-xl transition-all">
            <HelpCircle size={20} className="text-slate-400" />
            <span className="font-semibold">Help Center</span>
          </button>
        </nav>
      </div>

      <div className="mt-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-3xl p-5 text-white relative overflow-hidden group">
        <div className="relative z-10">
          <h4 className="font-bold text-sm mb-1">Upgrade to Pro</h4>
          <p className="text-[11px] text-purple-100 mb-3 leading-relaxed">Unlock advanced certification paths and mentor support.</p>
          <button className="w-full bg-white text-purple-600 py-2 rounded-lg text-xs font-bold hover:bg-purple-50 transition-colors shadow-sm">
            Learn More
          </button>
        </div>
        <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
      </div>
    </aside>
  );
};

export default Sidebar;
