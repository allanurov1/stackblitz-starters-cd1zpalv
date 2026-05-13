'use client';
import React from 'react';
import Link from 'next/link';

export default function AdsAdminDashboard() {
  const sections = [
    {
      id: '4.7',
      title: 'Настройка подачи',
      desc: 'Управление этапами публикации и лимитами фото',
      icon: '⚙️',
      href: '/admin/ads/post-settings',
      color: 'bg-emerald-500'
    },
    {
      id: '1.2',
      title: 'Категории',
      desc: 'Управление деревом разделов leglek.tm',
      icon: '📁',
      href: '/admin/ads/categories',
      color: 'bg-blue-500'
    },
    {
      id: '2.1',
      title: 'Шаблоны полей',
      desc: 'Конструктор характеристик для товаров',
      icon: '📝',
      href: '/admin/ads/templates',
      color: 'bg-purple-500'
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8 lg:p-12">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-black uppercase italic tracking-tighter text-slate-900">
            Управление <span className="text-emerald-500">Объявлениями</span>
          </h1>
          <p className="text-slate-400 text-[10px] uppercase font-bold tracking-[0.3em] mt-2">
            Панель администратора • Ashgabat 2026
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sections.map((item) => (
            <Link 
              key={item.id} 
              href={item.href}
              className="group bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
            >
              {/* Эффект свечения при наведении */}
              <div className={`absolute -right-4 -top-4 w-24 h-24 ${item.color} opacity-5 rounded-full group-hover:scale-150 transition-transform duration-700`} />
              
              <div className="relative z-10">
                <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center text-2xl text-white shadow-lg mb-6 group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">{item.id}</span>
                <h3 className="text-xl font-black uppercase italic tracking-tighter text-slate-800 mt-1 group-hover:text-emerald-500 transition-colors">
                  {item.title}
                </h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mt-3 leading-relaxed">
                  {item.desc}
                </p>
                
                <div className="mt-8 flex items-center gap-2 text-[9px] font-black uppercase text-slate-300 group-hover:text-slate-900 transition-colors">
                  Открыть раздел <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}