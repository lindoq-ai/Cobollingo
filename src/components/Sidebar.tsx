/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Home, BookOpen, Trophy, Shield, User, Settings } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const menuItems = [
    { id: 'athome', label: 'APRENDER', icon: Home, path: '/' },
    { id: 'practice', label: 'PRATICAR', icon: BookOpen, path: '/practice' },
    { id: 'leaderboard', label: 'LIGAS', icon: Trophy, path: '/leaderboard' },
    { id: 'quests', label: 'LOJA', icon: Shield, path: '/store' },
    { id: 'profile', label: 'PERFIL', icon: User, path: '/profile' },
    { id: 'settings', label: 'MAIS', icon: Settings, path: '/settings' },
  ];

  return (
    <div className="fixed left-0 top-0 h-screen w-20 lg:w-60 border-r border-[#1e293b] bg-[#0f172a] flex flex-col p-4 z-50">
      <div className="mb-10 flex items-center gap-2 px-2">
        <NavLink to="/" className="text-2xl font-black tracking-tight">
          <span className="text-[#10b981]">COBOL</span><span className="text-white">ingo</span>
        </NavLink>
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) => `w-full flex items-center gap-4 p-3 rounded-xl transition-all font-bold text-sm tracking-wide ${
              isActive
                ? 'bg-[#1e293b] text-[#10b981] border border-[#059669]'
                : 'text-[#94a3b8] hover:bg-[#1e293b] hover:text-white'
            }`}
          >
            <item.icon size={24} />
            <span className="hidden lg:block">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="pt-4 border-t border-[#1e293b] hidden lg:block">
        <div className="bg-[#1e293b] p-4 rounded-xl border border-[#334155]">
          <p className="text-[10px] text-[#94a3b8] uppercase font-bold tracking-widest mb-2">SISTEMA ATIVO</p>
          <div className="flex justify-between items-center bg-[#0B0E14] p-2 rounded-lg border border-[#334155]">
            <span className="text-xs font-bold text-[#10b981]">000100</span>
            <span className="text-[#94a3b8] font-mono text-[10px]">OK</span>
          </div>
        </div>
      </div>
    </div>
  );
}
