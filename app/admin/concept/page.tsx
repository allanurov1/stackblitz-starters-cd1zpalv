'use client';
import React, { useState } from 'react';

export default function ConceptPage() {
  // В будущем этот текст будет браться из базы/JSON
  const [staffNote, setStaffNote] = useState("Уважаемые коллеги! Сегодня запускаем обновление системы локаций. Всем быть внимательными.");

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      
      {/* ПРИВЕТСТВИЕ И ГЛАВНОЕ ОБЪЯВЛЕНИЕ ДЛЯ СОТРУДНИКОВ */}
      <section className="bg-emerald-600 rounded-[32px] p-8 text-white shadow-xl shadow-emerald-200 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-white/20 p-2 rounded-lg text-xl">📢</span>
            <h2 className="text-xl font-bold uppercase tracking-wider">Важное объявление для команды</h2>
          </div>
          <p className="text-lg font-medium bg-white/10 p-6 rounded-2xl border border-white/20 backdrop-blur-sm">
            {staffNote}
          </p>
          <button className="mt-4 text-xs bg-white text-emerald-700 px-4 py-2 rounded-full font-bold uppercase hover:bg-emerald-50 transition-all">
            Редактировать заметку (Только для Ковуса)
          </button>
        </div>
        <div className="absolute right-[-30px] top-[-30px] text-[150px] opacity-10 rotate-12">🦅</div>
      </section>

      {/* ОФИЦИАЛЬНАЯ МИССИЯ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-white rounded-[40px] p-10 border border-slate-100 shadow-sm space-y-6">
          <h1 className="text-3xl font-black text-slate-900 leading-tight">
            Leglek — Инновационная экосистема объявлений <span className="text-emerald-500">Туркменистана</span>
          </h1>
          
          <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
            <p>
              Леглек — доска объявлений для размещения объявлений о товарах, автомобилях, недвижимости, 
              вакансиях и резюме на рынке труда, а также услугах от частных лиц и компаний. 
            </p>
            <p className="font-semibold text-slate-800 border-l-4 border-emerald-500 pl-4 py-2 bg-emerald-50/50">
              Мы воодушевленные достижениями Туркменистана под руководством уважаемого Президента Сердар Гурбангулыевича 
              стремимся каждый день развивать и улучшать свой проект, безукоризненно соблюдая все информационные и правовые нормы.
            </p>
            <p>
              Наша миссия — давать возможность людям улучшить жизнь себе и другим. Через технологии мы помогаем людям и бизнесу, 
              упрощая решение любых задач — от повседневных до самых важных.
            </p>
            <p>
              На «Леглек» можно продать-купить всё, что угодно: от уютной квартиры и надежного автомобиля до редкой книги или готового бизнеса. 
              Наша база включает в себя всё, что нужно современному человеку для комфортной жизни.
            </p>
          </div>
        </div>

        {/* МОТИВАЦИОННЫЙ БЛОК ОТ МЕНЯ */}
        <div className="bg-slate-900 rounded-[40px] p-8 text-white flex flex-col justify-between">
          <div>
            <div className="text-4xl mb-6 text-emerald-400">✨</div>
            <h3 className="text-2xl font-bold mb-4 italic">«Будущее строится сегодня»</h3>
            <p className="text-slate-400 leading-relaxed">
              Leglek — это не просто код и база данных. Это мост между мечтой человека и её реализацией. 
              Каждое проверенное объявление, каждый довольный пользователь — это наш вклад в процветание нашей Родины.
            </p>
            <p className="mt-6 text-slate-400">
              Работая здесь, вы создаете цифровое лицо современного Туркменистана. Делайте это безупречно.
            </p>
          </div>
          <div className="pt-8 border-t border-slate-800 mt-8">
            <p className="text-sm font-bold text-emerald-500 uppercase tracking-widest">Вдохновение Leglek</p>
          </div>
        </div>
      </div>

      {/* КАРТОЧКИ ЦЕННОСТЕЙ */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { t: "Честность", d: "Прозрачность для всех пользователей", e: "🤝" },
          { t: "Скорость", d: "Мгновенный поиск и подача", e: "⚡" },
          { t: "Качество", d: "Только актуальные объявления", e: "💎" },
          { t: "Рост", d: "Постоянное развитие технологий", e: "🚀" },
        ].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all text-center">
            <div className="text-3xl mb-3">{item.e}</div>
            <h4 className="font-bold text-slate-800 mb-1">{item.t}</h4>
            <p className="text-xs text-slate-500">{item.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}