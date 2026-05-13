'use client';

import { useState, useEffect } from 'react';
import { MASTER_TEMPLATES, CategoryTemplate, FormField, FieldType } from '@/lib/data/master-templates';
import { initialCategories } from '@/lib/data/categories';

export default function TemplateManager() {
  const [templates, setTemplates] = useState<CategoryTemplate[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingFieldId, setEditingFieldId] = useState<string | null>(null);

  useEffect(() => {
    setTemplates(MASTER_TEMPLATES);
    if (MASTER_TEMPLATES.length > 0) setSelectedId(MASTER_TEMPLATES[0].id);
  }, []);

  const active = templates.find(t => t.id === selectedId);

  // --- КОНТРОЛЬ КОНФЛИКТОВ ---
  const usedCategoryMap: Record<string, string> = {};
  templates.forEach(t => {
    t.categoryIds.forEach(catId => {
      if (t.id !== selectedId) usedCategoryMap[catId] = t.name;
    });
  });

  // --- УПРАВЛЕНИЕ ШАБЛОНАМИ ---
  const handleCreateTemplate = () => {
    const newT = { id: `temp_${Date.now()}`, name: 'TÄZE ŞABLON', categoryIds: [], fields: [] };
    setTemplates([...templates, newT]);
    setSelectedId(newT.id);
  };

  const handleDuplicateTemplate = (e: React.MouseEvent, template: CategoryTemplate) => {
    e.stopPropagation();
    const duplicated = { 
      ...template, 
      id: `copy_${Date.now()}`, 
      name: `${template.name} (KOPIÝASY)`,
      categoryIds: [] // Категории не копируем, чтобы не было конфликтов сразу
    };
    setTemplates([...templates, duplicated]);
    setSelectedId(duplicated.id);
  };

  const handleDeleteTemplate = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (confirm("Siz bu şablony öçürmek isleýärsiňizmi?")) {
      const newTemplates = templates.filter(t => t.id !== id);
      setTemplates(newTemplates);
      if (selectedId === id) setSelectedId(newTemplates.length > 0 ? newTemplates[0].id : null);
    }
  };

  const updateActiveTemplate = (updates: Partial<CategoryTemplate>) => {
    setTemplates(prev => prev.map(t => t.id === selectedId ? { ...t, ...updates } : t));
  };

  const updateField = (fieldId: string, fieldUpdates: Partial<FormField>) => {
    setTemplates(prev => prev.map(t => {
      if (t.id === selectedId) {
        return { ...t, fields: t.fields.map(f => f.id === fieldId ? { ...f, ...fieldUpdates } : f) };
      }
      return t;
    }));
  };

  const handleAddField = () => {
    if (!active) return;
    const newField: FormField = { 
      id: `f_${Date.now()}`, label: { tm: 'Täze meýdan', ru: 'Новое поле' }, 
      type: 'text', required: false, options: [] 
    };
    updateActiveTemplate({ fields: [...active.fields, newField] });
    setEditingFieldId(newField.id);
  };

  const toggleCategory = (catId: string) => {
    if (!active) return;
    const exists = active.categoryIds.includes(catId);
    updateActiveTemplate({ categoryIds: exists ? active.categoryIds.filter(id => id !== catId) : [...active.categoryIds, catId] });
  };

  const renderCategoryTree = (parentId: string | null = null, level = 0) => {
    return (initialCategories || [])
      .filter(c => c.parentId === parentId)
      .map(cat => {
        const isOccupied = usedCategoryMap[cat.id];
        const isSelected = active?.categoryIds?.includes(cat.id);
        return (
          <div key={cat.id} className="mb-1">
            <button 
              onClick={() => toggleCategory(cat.id)} 
              className={`w-full text-left px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all flex justify-between items-center ${isSelected ? 'bg-emerald-500 text-white shadow-md' : isOccupied ? 'bg-orange-100 text-orange-500 border-2 border-orange-200' : 'bg-slate-50 text-slate-400'}`} 
              style={{ marginLeft: `${level * 12}px`, width: `calc(100% - ${level * 12}px)` }}
            >
              <span>{cat.icon} {cat.name}</span>
              {isOccupied && !isSelected && <span className="text-[7px] bg-orange-500 text-white px-2 py-0.5 rounded-full italic font-black">BAR</span>}
            </button>
            {renderCategoryTree(cat.id, level + 1)}
          </div>
        );
      });
  };

  // --- ФУНКЦИЯ СОХРАНЕНИЯ В ФАЙЛ ---
  const handleFinalSave = async () => {
    try {
      const response = await fetch('/api/save-templates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(templates),
      });

      const result = await response.json();

      if (result.success) {
        alert("✅ Şablonlar üstünlikli faýla ýazyldy!");
      } else {
        alert("❌ Ýalňyşlyk: " + result.error);
      }
    } catch (err) {
      alert("❌ Serwer bilen baglanşykda näsazlyk ýüze çykdy!");
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 p-6 bg-[#f8fafc] min-h-screen font-black italic">
      
      {/* ЛЕВАЯ ПАНЕЛЬ ШАБЛОНОВ */}
      <div className="w-full lg:w-96 space-y-6">
        <div className="bg-white p-6 rounded-[45px] shadow-sm border border-slate-50">
          <h3 className="text-[10px] uppercase tracking-[0.3em] text-slate-300 mb-6 ml-4 font-black">Şablon Dolandyryş</h3>
          <div className="space-y-4 mb-8">
            {templates.map(t => (
              <div key={t.id} className="relative group">
                <button onClick={() => setSelectedId(t.id)} className={`w-full p-6 pr-24 rounded-[35px] text-left transition-all uppercase ${selectedId === t.id ? 'bg-slate-900 text-white scale-[1.02] shadow-2xl' : 'bg-slate-50 text-slate-400'}`}>
                  <span className="block text-xs leading-none truncate font-black">{t.name}</span>
                  <span className="text-[8px] opacity-40 not-italic italic mt-1 block">{(t.fields || []).length} meýdança / {(t.categoryIds || []).length} şaha</span>
                </button>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={(e) => handleDuplicateTemplate(e, t)} title="Kopiýa" className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs shadow-lg hover:scale-110 transition-transform font-black">❐</button>
                  <button onClick={(e) => handleDeleteTemplate(e, t.id)} title="Poz" className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center text-xs shadow-lg hover:scale-110 transition-transform font-black">✕</button>
                </div>
              </div>
            ))}
          </div>
          <button onClick={handleCreateTemplate} className="w-full py-6 border-4 border-dashed border-slate-100 rounded-[35px] text-slate-300 hover:border-emerald-500 hover:text-emerald-500 uppercase transition-all font-black">+ Täze Şablon</button>
        </div>

        {active && (
          <div className="bg-white p-6 rounded-[45px] shadow-sm border border-slate-50">
            <h4 className="text-[10px] uppercase text-slate-300 mb-6 ml-4 italic font-black">Şahalar</h4>
            <div className="max-h-[450px] overflow-y-auto pr-2 custom-scrollbar text-[10px]">{renderCategoryTree(null)}</div>
          </div>
        )}
      </div>

      {/* ГЛАВНЫЙ КОНСТРУКТОР */}
      <div className="flex-1">
        {active ? (
          <div className="bg-white p-12 rounded-[65px] shadow-sm border border-slate-100 relative overflow-hidden">
            {active.categoryIds?.some(id => usedCategoryMap[id]) && (
              <div className="absolute top-0 left-0 right-0 bg-orange-500 text-white text-[10px] py-2 text-center uppercase tracking-widest font-black">
                ÜNS BERIŇ: BU ŞABLONDAKY KÄBIR BÖLÜMLER BAŞGA ŞABLONDA BAR!
              </div>
            )}

            <input className="text-5xl font-black uppercase italic outline-none text-slate-900 bg-transparent w-full mb-12 mt-4 focus:text-emerald-500 border-b-4 border-slate-50" value={active.name} onChange={(e) => updateActiveTemplate({ name: e.target.value.toUpperCase() })} />

            <div className="space-y-5">
              {(active.fields || []).map((field) => (
                <div key={field.id} className="bg-slate-50 rounded-[40px] border-2 border-transparent hover:border-emerald-100 transition-all shadow-sm">
                  <div className="p-7 flex items-center justify-between">
                    <div className="flex items-center gap-5">
                      <span className="text-[10px] bg-white px-4 py-1.5 rounded-full text-slate-400 font-black uppercase shadow-sm">{field.type}</span>
                      <div className="font-black uppercase text-slate-800 text-xl leading-none">{field.label.tm}</div>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => setEditingFieldId(editingFieldId === field.id ? null : field.id)} className={`px-8 py-4 rounded-[20px] font-black text-[10px] uppercase transition-all ${editingFieldId === field.id ? 'bg-slate-900 text-white shadow-xl' : 'bg-white text-slate-400 shadow-sm'}`}>Sazla</button>
                      <button onClick={() => updateActiveTemplate({ fields: active.fields.filter(f => f.id !== field.id) })} className="w-12 h-12 bg-white text-red-300 rounded-[20px] flex items-center justify-center hover:text-red-500 transition-all">✕</button>
                    </div>
                  </div>

                  {editingFieldId === field.id && (
                    <div className="p-10 bg-white/60 border-t-2 border-white rounded-b-[40px] space-y-8 animate-in slide-in-from-top-4 duration-300">
                      <div className="grid grid-cols-2 gap-6">
                        <input className="p-6 rounded-[25px] bg-white shadow-inner outline-none text-sm font-black" value={field.label.tm} placeholder="Ady (TM)" onChange={(e) => updateField(field.id, { label: { ...field.label, tm: e.target.value } })} />
                        <input className="p-6 rounded-[25px] bg-white shadow-inner outline-none text-sm font-black" value={field.label.ru} placeholder="Ady (RU)" onChange={(e) => updateField(field.id, { label: { ...field.label, ru: e.target.value } })} />
                      </div>
                      <select className="w-full p-6 rounded-[25px] bg-white shadow-sm outline-none text-xs font-black uppercase cursor-pointer" value={field.type} onChange={(e) => updateField(field.id, { type: e.target.value as FieldType })}>
                        <option value="text">Input - Text</option>
                        <option value="number">Input - Number</option>
                        <option value="select">Select Box</option>
                        <option value="radio">Radio Buttons</option>
                        <option value="number_range">Number Range</option>
                        <option value="color_select">Color Select</option>
                      </select>

                      {(field.type === 'select' || field.type === 'radio' || field.type === 'color_select') && (
                        <div className={`p-8 rounded-[35px] space-y-4 ${field.type === 'color_select' ? 'bg-orange-50' : 'bg-emerald-50'}`}>
                           <label className="text-[10px] uppercase font-black ml-2 text-slate-500">Seçimleri ýazyň (meselem: Red, Blue, Toyota...)</label>
                           <textarea className="w-full p-6 rounded-[25px] border-none outline-none text-sm min-h-[120px] shadow-inner font-bold" value={field.options?.join(', ') || ''} onChange={(e) => updateField(field.id, { options: e.target.value.split(',').map(s => s.trim()) })} />
                        </div>
                      )}

                      {field.type === 'number_range' && (
                        <div className="p-8 bg-blue-50 rounded-[35px] space-y-5">
                           <div className="grid grid-cols-2 gap-6">
                              <input type="number" className="p-5 rounded-[20px] bg-white outline-none font-black shadow-sm" placeholder="Min" />
                              <input type="number" className="p-5 rounded-[20px] bg-white outline-none font-black shadow-sm" placeholder="Max" />
                           </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
              <button onClick={handleAddField} className="w-full py-14 border-4 border-dashed border-slate-100 rounded-[50px] text-slate-300 font-black uppercase hover:border-emerald-200 hover:text-emerald-500 transition-all text-2xl italic tracking-tighter font-black">+ Täze Meýdança Goş</button>
            </div>

            {/* ГЛАВНАЯ КНОПКА СОХРАНЕНИЯ */}
            <button 
              onClick={handleFinalSave} 
              className="w-full mt-20 py-12 bg-slate-900 text-emerald-400 rounded-[50px] font-black text-4xl uppercase italic hover:bg-emerald-500 hover:text-white transition-all shadow-2xl active:scale-95 transform hover:-translate-y-2"
            >
              ÝATDA SAKLA
            </button>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center py-40 opacity-20">
             <div className="text-9xl mb-10">🧩</div>
             <div className="text-4xl font-black uppercase italic tracking-[0.5em] text-slate-400 text-center leading-loose">Şablon Saýlaň <br/> ýada täzesini dörediň</div>
          </div>
        )}
      </div>
    </div>
  );
}