'use client';

import React from 'react';

export default function DynamicForm({ 
  fields, 
  formData = {}, 
  setFormData = () => {}, 
  lang = 'tm' 
}: any) {
  
  if (!fields || fields.length === 0) {
    return (
      <div className="p-10 border-2 border-dashed border-slate-100 rounded-[40px] text-center">
        <p className="text-slate-400 font-bold uppercase italic text-xs tracking-widest">
          {lang === 'tm' ? 'Kategoriýa saýlanyňdan soň' : 'После выбора категории'} <br/> 
          {lang === 'tm' ? 'şablon görkeziler...' : 'появится шаблон...'}
        </p>
      </div>
    );
  }

  const handleChange = (id: string, value: any) => {
    setFormData({ ...formData, [id]: value });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-in fade-in duration-500">
      {fields.map((field: any) => (
        <div 
          key={field.id} 
          className={`${field.type === 'select' ? 'col-span-2' : 'col-span-1'} flex flex-col`}
        >
          <label className="ml-5 mb-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
            {field.label[lang] || field.label.ru} {field.required && <span className="text-emerald-500">*</span>}
          </label>
          
          {field.type === 'select' ? (
            <div className="relative">
              <select 
                value={formData[field.id] || ""}
                onChange={(e) => handleChange(field.id, e.target.value)}
                className="w-full p-6 bg-slate-50 border-2 border-transparent rounded-[30px] font-bold outline-none focus:border-emerald-500 focus:bg-white transition-all appearance-none cursor-pointer text-slate-900"
              >
                <option value="">{lang === 'tm' ? 'Saýlaň...' : 'Выберите...'}</option>
                {/* ВАЖНО: проверяем и options, и rawOptions на всякий случай */}
                {(field.options || []).map((opt: string) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <div className="absolute right-8 top-7 pointer-events-none text-slate-400">▼</div>
            </div>
          ) : (
            <div className="relative">
              <input 
                type={field.type === 'number' ? 'number' : 'text'} 
                value={formData[field.id] || ""}
                onChange={(e) => handleChange(field.id, e.target.value)}
                placeholder={field.label[lang] || field.label.ru}
                className="w-full p-6 bg-slate-50 border-2 border-transparent rounded-[30px] font-bold outline-none focus:border-emerald-500 focus:bg-white transition-all text-slate-900" 
              />
              {field.unit && (
                <span className="absolute right-8 top-6 font-black text-slate-300 text-xs uppercase">
                  {field.unit}
                </span>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}