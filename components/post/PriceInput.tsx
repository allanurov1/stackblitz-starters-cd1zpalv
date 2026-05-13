'use client';
import React, { useState } from 'react';

export default function PriceInput() {
  const [value, setValue] = useState('');

  return (
    <div className="bg-white p-8 rounded-[40px] shadow-lg border-2 border-emerald-50 group focus-within:border-emerald-500 transition-all">
      <label className="text-[10px] font-black text-slate-400 uppercase mb-4 block text-center tracking-[0.3em]">
        Цена (ТМТ)
      </label>
      <div className="flex items-center justify-center gap-3">
        <input 
          type="number" 
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="0" 
          className="w-full text-center text-7xl font-black text-emerald-500 bg-transparent outline-none placeholder:opacity-10"
        />
        <span className="text-2xl font-black text-emerald-200 uppercase italic">tmt</span>
      </div>
      {value && (
        <div className="mt-4 text-center">
          <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">
            Будет отображено как: {Number(value).toLocaleString()} TMT
          </span>
        </div>
      )}
    </div>
  );
}