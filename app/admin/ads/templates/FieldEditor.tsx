'use client';
import React from 'react';
// Импортируем типы из нашего НОВОГО живого файла данных
import { CategoryField } from '../../../../lib/data/app-templates';

/**
 * COMPONENT: FieldEditor
 * Описание: Правая панель для управления полями (параметрами) шаблона.
 * Особенности: Поддержка типов данных (slider, toggle, select, checkbox), 
 * редактирование существующих полей, макет для leglek.tm.
 */

interface Props {
  fieldForm: any;
  setFieldForm: (val: any) => void;
  onAdd: () => void;
  fields: CategoryField[];
  onRemove: (id: string) => void;
  onEdit: (f: CategoryField) => void;
}

export const FieldEditor = ({ 
  fieldForm, 
  setFieldForm, 
  onAdd, 
  fields, 
  onRemove, 
  onEdit 
}: Props) => {

  const isEditing = fields.some(f => f.id === fieldForm.id && fieldForm.id !== '');

  return (
    <div className="flex flex-col h-full bg-white text-left overflow-hidden">
      {/* HEADER ПАНЕЛИ */}
      <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <div>
          <h2 className="text-xl font-black uppercase italic text-slate-800">
            Конструктор <span className="text-emerald-500">Параметров</span>
          </h2>
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">
            Настройка полей для объявлений • leglek.tm
          </p>
        </div>
        <div className="px-4 py-2 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <span className="text-[10px] font-black text-slate-500 uppercase">Всего: {fields.length}</span>
        </div>
      </div>

      <div className="p-8 overflow-y-auto custom-scrollbar flex-1 pb-32">
        
        {/* ФОРМА СОЗДАНИЯ / РЕДАКТИРОВАНИЯ */}
        <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
          
          <div className="grid grid-cols-12 gap-5 relative z-10">
            {/* Названия */}
            <div className="col-span-12 md:col-span-6 space-y-3">
              <label className="text-[9px] font-black text-emerald-500 uppercase ml-2">Названия (RU / TM)</label>
              <input 
                placeholder="Название (Русский)" 
                value={fieldForm.label.ru} 
                onChange={e => setFieldForm({...fieldForm, label: {...fieldForm.label, ru: e.target.value}})} 
                className="w-full p-4 rounded-2xl bg-slate-800 border-none text-white text-xs font-bold placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 transition-all" 
              />
              <input 
                placeholder="Название (Туркменский)" 
                value={fieldForm.label.tm} 
                onChange={e => setFieldForm({...fieldForm, label: {...fieldForm.label, tm: e.target.value}})} 
                className="w-full p-4 rounded-2xl bg-slate-800 border-none text-white text-xs font-bold placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 transition-all" 
              />
            </div>

            {/* Тип и ID */}
            <div className="col-span-12 md:col-span-6 space-y-3">
              <label className="text-[9px] font-black text-emerald-500 uppercase ml-2">Тип данных и системный ID</label>
              <select 
                value={fieldForm.type} 
                onChange={e => setFieldForm({...fieldForm, type: e.target.value})} 
                className="w-full p-4 rounded-2xl bg-slate-800 border-none text-white text-xs font-black uppercase focus:ring-2 focus:ring-emerald-500 transition-all appearance-none"
              >
                <option value="text">Текст (Простой)</option>
                <option value="number">Число (Ввод)</option>
                <option value="slider">Слайдер (Год / Цена)</option>
                <option value="toggle">Переключатель (Да/Нет)</option>
                <option value="checkbox">Галочка (Чекбокс)</option>
                <option value="select">Выпадающий список</option>
                <option value="radio">Радио-кнопки</option>
              </select>
              <input 
                placeholder="ID (напр: car_year)" 
                value={fieldForm.id} 
                onChange={e => setFieldForm({...fieldForm, id: e.target.value})} 
                className="w-full p-4 rounded-2xl bg-slate-800 border-none text-white text-[10px] font-mono placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 transition-all" 
              />
            </div>

            {/* Настройки специфичные для типов */}
            <div className="col-span-12 pt-2">
              {fieldForm.type === 'slider' ? (
                <div className="grid grid-cols-3 gap-4 p-5 bg-slate-800/50 rounded-3xl border border-slate-700/50">
                  <div className="space-y-1">
                    <span className="text-[8px] font-black text-slate-500 uppercase ml-1">Минимум</span>
                    <input type="number" value={fieldForm.min} onChange={e => setFieldForm({...fieldForm, min: +e.target.value})} className="w-full p-3 bg-slate-800 rounded-xl text-white text-xs border-none focus:ring-1 focus:ring-emerald-500" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[8px] font-black text-slate-500 uppercase ml-1">Максимум</span>
                    <input type="number" value={fieldForm.max} onChange={e => setFieldForm({...fieldForm, max: +e.target.value})} className="w-full p-3 bg-slate-800 rounded-xl text-white text-xs border-none focus:ring-1 focus:ring-emerald-500" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[8px] font-black text-slate-500 uppercase ml-1">Ед. изм (км/$)</span>
                    <input placeholder="км" value={fieldForm.unit} onChange={e => setFieldForm({...fieldForm, unit: e.target.value})} className="w-full p-3 bg-slate-800 rounded-xl text-white text-xs border-none focus:ring-1 focus:ring-emerald-500" />
                  </div>
                </div>
              ) : (fieldForm.type === 'select' || fieldForm.type === 'radio') ? (
                <div className="space-y-2">
                  <span className="text-[8px] font-black text-slate-500 uppercase ml-3">Опции списка (через запятую)</span>
                  <textarea 
                    placeholder="Напр: Автомат, Механика, Робот" 
                    value={fieldForm.rawOptions} 
                    onChange={e => setFieldForm({...fieldForm, rawOptions: e.target.value})} 
                    className="w-full p-4 bg-slate-800 rounded-3xl text-white text-xs border-none h-20 focus:ring-2 focus:ring-emerald-500 transition-all"
                  />
                </div>
              ) : fieldForm.type === 'checkbox' ? (
                <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                   <p className="text-[10px] font-bold text-emerald-400 uppercase italic">Тип «Галочка» не требует дополнительных настроек. Пользователь просто отмечает поле как активное.</p>
                </div>
              ) : null}
            </div>

            <button 
              onClick={onAdd} 
              className={`col-span-12 py-5 rounded-3xl font-black uppercase text-[11px] tracking-[0.2em] transition-all shadow-xl active:scale-[0.98]
                ${isEditing ? 'bg-amber-500 hover:bg-amber-600' : 'bg-emerald-500 hover:bg-emerald-600'} text-white`}
            >
              {isEditing ? 'Обновить параметр в шаблоне' : 'Добавить параметр в список +'}
            </button>
          </div>
        </div>

        {/* СПИСОК УЖЕ ДОБАВЛЕННЫХ ПОЛЕЙ */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {fields.map(f => (
            <div key={f.id} className="bg-white border border-slate-100 p-5 rounded-3xl flex justify-between items-center group hover:border-emerald-500 hover:shadow-xl hover:shadow-emerald-50 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-colors">
                  <span className="text-[8px] font-black uppercase">{f.type.substring(0,3)}</span>
                </div>
                <div className="text-left">
                  <p className="text-[11px] font-black uppercase text-slate-800 tracking-tight">{f.label.ru}</p>
                  <p className="text-[8px] font-bold text-slate-400 uppercase mt-0.5 tracking-widest italic">{f.id}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => onEdit(f)} 
                  className="w-8 h-8 flex items-center justify-center bg-slate-50 text-slate-400 rounded-xl hover:bg-amber-500 hover:text-white transition-all shadow-sm"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256"><path d="M225.83,48.07l-17.9-17.9a16,16,0,0,0-22.62,0L176,39.51,216.49,80l8.66-8.66A16,16,0,0,0,225.83,48.07ZM166.9,48.6,35.07,180.42a16,16,0,0,0-4.68,11.31V216a16,16,0,0,0,16,16H72.27a16,16,0,0,0,11.31-4.68L215.4,95.49ZM64,216H48V200l112-112,16,16Z"></path></svg>
                </button>
                <button 
                  onClick={() => onRemove(f.id)} 
                  className="w-8 h-8 flex items-center justify-center bg-slate-50 text-rose-300 rounded-xl hover:bg-rose-500 hover:text-white transition-all shadow-sm"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"></path></svg>
                </button>
              </div>
            </div>
          ))}
          {fields.length === 0 && (
            <div className="col-span-full py-20 border-2 border-dashed border-slate-100 rounded-[3rem] flex flex-col items-center justify-center text-slate-300">
               <p className="text-[10px] font-black uppercase tracking-widest">Список полей пуст</p>
               <p className="text-[8px] mt-2">Добавьте первый параметр выше</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};