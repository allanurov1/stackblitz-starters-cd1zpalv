'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ADMIN_NAV } from '@/constants/adminNavigation';

export default function AdminSidebar() {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<string[]>(['main', 'langs']); 

  const toggleMenu = (id: string) => {
    setOpenMenus(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <aside className="w-72 h-screen bg-[#0f172a] text-slate-300 flex flex-col fixed left-0 top-0 overflow-y-auto border-r border-slate-800 shadow-2xl z-50">
      <div className="p-6 mb-2 flex items-center gap-3 bg-slate-900/80 sticky top-0 z-10 backdrop-blur-md">
        <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg">L</div>
        <div>
          <h1 className="text-lg font-black text-white tracking-tight leading-none">LEGLEK</h1>
          <p className="text-[9px] text-emerald-500 font-bold uppercase tracking-[0.2em] mt-1">Admin System</p>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1 pb-10">
        {ADMIN_NAV.map((menu) => {
          const isOpen = openMenus.includes(menu.id);
          const isActiveGroup = menu.subItems.some(sub => pathname.startsWith(sub.path));

          return (
            <div key={menu.id} className="mb-1">
              <button
                onClick={() => toggleMenu(menu.id)}
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 group ${isOpen || isActiveGroup ? 'bg-slate-800/60 text-white' : 'hover:bg-slate-800/30'}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-8 h-8 flex items-center justify-center rounded-lg text-lg ${isOpen ? 'bg-emerald-500 text-white shadow-lg' : 'bg-slate-800 group-hover:bg-slate-700'}`}>
                    {/* Рендерим обычное эмодзи */}
                    {menu.icon}
                  </span>
                  <span className={`font-bold text-[13px] tracking-wide ${isActiveGroup ? 'text-emerald-400' : ''}`}>
                    {menu.title}
                  </span>
                </div>
                <span className={`text-[10px] opacity-40 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>▼</span>
              </button>

              {isOpen && (
                <div className="mt-1 ml-4 border-l-2 border-slate-800/50 pl-2 space-y-1">
                  {menu.subItems.map((sub) => (
                    <Link
                      key={sub.id}
                      href={sub.path}
                      className={`block py-2 px-4 text-[12px] rounded-lg transition-all ${pathname === sub.path ? 'bg-emerald-500/10 text-emerald-400 font-bold' : 'hover:text-white hover:bg-slate-800/30 text-slate-400'}`}
                    >
                      {sub.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer Ковус */}
      <div className="p-4 bg-slate-900/80 border-t border-slate-800 sticky bottom-0">
        <div className="flex items-center gap-3 p-2 rounded-xl bg-slate-800/40 border border-slate-700/30">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white font-black">K</div>
          <div className="overflow-hidden">
            <p className="text-[9px] text-emerald-500 font-bold uppercase tracking-tighter">Главный админ</p>
            <p className="text-sm text-white font-bold truncate tracking-wide">Ковус</p>
          </div>
        </div>
      </div>
    </aside>
  );
}