'use client';

import React from 'react';
import { allCategories } from '@/lib/data/categories';
import { useTemplateEditor } from './useTemplateEditor';
import { CategoryTree } from './CategoryTree';
import { FieldEditor } from './FieldEditor';
import { TemplateCard } from './TemplateCard';

export default function TemplatesAdminPage() {
  const {
    templates,
    selectedTpl,
    setSelectedTpl,
    expandedCats,
    setExpandedCats,
    fieldForm,
    setFieldForm,
    handleSelectCategory,
    handleAddField,
    handleRemoveField,
    createNewTemplate,
    deleteTemplate,
    saveToFile 
  } = useTemplateEditor();

  const toggleExpand = (id: string) => {
    setExpandedCats(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-6 md:p-12 font-sans text-slate-900 pb-40 text-left">
      <div className="max-w-[1650px] mx-auto">
        
        {/* 1. ВЕРХНЯЯ ПАНЕЛЬ (Dashboard Header) */}
        <header className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="text-left">
            <h1 className="text-4xl font-black tracking-tighter text-slate-900 italic uppercase">
              Leglek<span className="text-emerald-500">.Admin</span>
            </h1>
            <p className="text-[9px] uppercase tracking-[0.4em] text-slate-400 mt-2 font-black bg-white px-5 py-2 rounded-full shadow-sm inline-block border border-slate-100">
              Architecture v6.0 Enterprise • Ashgabat
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            {/* КНОПКА ФИЗИЧЕСКОГО СОХРАНЕНИЯ В ФАЙЛ */}
            <button 
              onClick={saveToFile}
              className="px-8 py-5 bg-emerald-500 text-white rounded-[2rem] text-[10px] font-black uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-100 active:scale-95 border-b-4 border-emerald-700"
            >
              💾 Сохранить изменения в базу
            </button>

            <button 
              onClick={createNewTemplate}
              className="px-10 py-5 bg-slate-900 text-white rounded-[2rem] text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95 border-b-4 border-slate-950"
            >
              + Создать новый шаблон
            </button>
          </div>
        </header>

        {/* 2. СЕТКА ШАБЛОНОВ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-24">
          {templates.map((tpl) => (
            <TemplateCard 
              key={tpl.id}
              tpl={tpl}
              isSelected={selectedTpl?.id === tpl.id}
              onSelect={setSelectedTpl}
              onDelete={deleteTemplate}
            />
          ))}
        </div>

        {/* 3. МОДАЛЬНОЕ ОКНО РЕДАКТИРОВАНИЯ */}
        {selectedTpl && (
          <div className="fixed inset-0 bg-slate-900/95 backdrop-blur-xl z-[9999] flex items-center justify-center p-4 md:p-6 animate-in fade-in zoom-in-95 duration-300">
            <div className="bg-white w-full max-w-[1750px] h-full max-h-[96vh] rounded-[3.5rem] shadow-2xl overflow-hidden flex flex-col border-[6px] border-white relative">
              
              {/* ХЕДЕР РЕДАКТОРА */}
              <div className="px-10 py-6 bg-slate-50 border-b border-slate-100 flex justify-between items-center shrink-0">
                <div className="flex items-center gap-6">
                  <input 
                    value={selectedTpl.name}
                    onChange={(e) => setSelectedTpl({...selectedTpl, name: e.target.value})}
                    className="bg-transparent text-2xl font-black uppercase italic tracking-tighter text-slate-800 border-none focus:ring-0 w-[400px]"
                  />
                  <div className="h-8 w-px bg-slate-200" />
                  <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">
                    Редактирование Конфигурации
                  </span>
                </div>
                
                <button 
                  onClick={() => setSelectedTpl(null)}
                  className="px-8 py-3 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-rose-500 transition-all shadow-lg active:scale-95"
                >
                  Закрыть редактор
                </button>
              </div>

              {/* ТЕЛО РЕДАКТОРА */}
              <div className="flex flex-1 overflow-hidden">
                <div className="w-[450px] border-r border-slate-100 flex flex-col bg-white">
                  <CategoryTree 
                    allCategories={allCategories}
                    selectedIds={selectedTpl.categoryIds}
                    expandedCats={expandedCats}
                    onToggleExpand={toggleExpand}
                    onSelect={handleSelectCategory}
                    templates={templates}
                    currentTplId={selectedTpl.id}
                  />
                </div>

                <div className="flex-1 bg-slate-50/30 overflow-hidden">
                  <FieldEditor 
                    fieldForm={fieldForm}
                    setFieldForm={setFieldForm}
                    onAdd={handleAddField}
                    fields={selectedTpl.fields}
                    onRemove={handleRemoveField}
                    onEdit={(f) => setFieldForm({...f, rawOptions: f.options?.join(', ')})}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}