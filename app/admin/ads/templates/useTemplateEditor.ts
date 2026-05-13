'use client';
import { useState, useEffect } from 'react';
import { allCategories } from '@/lib/data/categories'; 
import { ALL_TEMPLATES, TemplateGroup, CategoryField } from '@/lib/data/app-templates';

export const useTemplateEditor = () => {
  // Устанавливаем начальное состояние из нашего файла
  const [templates, setTemplates] = useState<TemplateGroup[]>(ALL_TEMPLATES);
  const [selectedTpl, setSelectedTpl] = useState<TemplateGroup | null>(null);
  const [expandedCats, setExpandedCats] = useState<string[]>([]);
  
  const [fieldForm, setFieldForm] = useState<any>({
    id: '',
    label: { ru: '', tm: '' },
    type: 'text',
    required: false,
    options: [],
    unit: '',
    rawOptions: '',
    min: 1900,
    max: 2026,
    step: 1
  });

  // --- ШАГ 1: УМНАЯ ЗАГРУЗКА ---
  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch('/api/settings');
        const data = await res.json();
        
        if (data.templates && data.templates.length > 0) {
          // МЫ НЕ ПРОСТО ЗАМЕНЯЕМ, А ОБЪЕДИНЯЕМ
          // Приоритет отдаем данным из базы, но если в базе нет шаблона с таким ID, 
          // который есть в нашем локальном файле ALL_TEMPLATES — мы его добавляем.
          const mergedTemplates = [...data.templates];
          
          ALL_TEMPLATES.forEach(localTpl => {
            const exists = mergedTemplates.some(t => t.id === localTpl.id);
            if (!exists) {
              mergedTemplates.push(localTpl);
            }
          });

          setTemplates(mergedTemplates);
          localStorage.setItem('leglek_templates', JSON.stringify(mergedTemplates));
        }
      } catch (err) {
        console.error("Ошибка загрузки настроек", err);
        const saved = localStorage.getItem('leglek_templates');
        if (saved) {
          setTemplates(JSON.parse(saved));
        }
      }
    };
    loadData();
  }, []);

  const getAllChildIds = (nodeId: string): string[] => {
    const ids: string[] = [nodeId];
    const findAndCollect = (nodes: any[]): boolean => {
      for (const n of nodes) {
        if (n.id === nodeId) {
          if (n.children) {
            const collect = (children: any[]) => {
              children.forEach(c => {
                ids.push(c.id);
                if (c.children) collect(c.children);
              });
            };
            collect(n.children);
          }
          return true;
        }
        if (n.children && findAndCollect(n.children)) return true;
      }
      return false;
    };
    findAndCollect(allCategories);
    return ids;
  };

  const handleSelectCategory = (id: string, includeChildren = false) => {
    if (!selectedTpl) return;
    if (!id) return;

    const idsToProcess = includeChildren ? getAllChildIds(id) : [id];
    const allSelected = idsToProcess.every(cid => selectedTpl.categoryIds.includes(cid));
    
    let nextIds: string[];
    if (allSelected) {
      nextIds = selectedTpl.categoryIds.filter(cid => !idsToProcess.includes(cid));
    } else {
      const busyIds = templates
        .filter(t => t.id !== selectedTpl.id)
        .flatMap(t => t.categoryIds);
      
      const freeIds = idsToProcess.filter(cid => !busyIds.includes(cid));
      nextIds = Array.from(new Set([...selectedTpl.categoryIds, ...freeIds]));
    }

    const updated = { ...selectedTpl, categoryIds: nextIds };
    setSelectedTpl(updated);
    setTemplates(prev => prev.map(t => t.id === updated.id ? updated : t));
  };

  const handleAddField = () => {
    if (!selectedTpl || !fieldForm.label.ru) return;
    const finalId = fieldForm.id.trim() || `f_${Date.now()}`;
    
    let opts: string[] = [];
    if (fieldForm.type === 'toggle') opts = ['Да', 'Нет'];
    else if (fieldForm.rawOptions) {
      opts = fieldForm.rawOptions.split(',').map((o: string) => o.trim()).filter(Boolean);
    }

    const newField: CategoryField = {
      ...fieldForm,
      id: finalId,
      options: opts.length > 0 ? opts : undefined,
      min: fieldForm.type === 'slider' ? Number(fieldForm.min) : undefined,
      max: fieldForm.type === 'slider' ? Number(fieldForm.max) : undefined,
    };

    const isEdit = selectedTpl.fields.some(f => f.id === finalId);
    const nextFields = isEdit 
      ? selectedTpl.fields.map(f => f.id === finalId ? newField : f)
      : [...selectedTpl.fields, newField];

    const updated = { ...selectedTpl, fields: nextFields };
    setSelectedTpl(updated);
    setTemplates(prev => prev.map(t => t.id === updated.id ? updated : t));
    
    setFieldForm({ id: '', label: { ru: '', tm: '' }, type: 'text', rawOptions: '', min: 1900, max: 2026, step: 1, unit: '', required: false });
  };

  const handleRemoveField = (id: string) => {
    if (!selectedTpl) return;
    const updated = { ...selectedTpl, fields: selectedTpl.fields.filter(f => f.id !== id) };
    setSelectedTpl(updated);
    setTemplates(prev => prev.map(t => t.id === updated.id ? updated : t));
  };

  const createNewTemplate = () => {
    const n: TemplateGroup = { 
      id: `tpl_${Date.now()}`, 
      name: "НОВАЯ КОНФИГУРАЦИЯ", 
      fields: [], 
      categoryIds: [] 
    };
    setTemplates(prev => [n, ...prev]);
    setSelectedTpl(n);
  };

  const deleteTemplate = (id: string) => {
    if (confirm("Удалить этот шаблон навсегда?")) {
      const nextTemplates = templates.filter(t => t.id !== id);
      setTemplates(nextTemplates);
      if (selectedTpl?.id === id) setSelectedTpl(null);
      localStorage.setItem('leglek_templates', JSON.stringify(nextTemplates));
    }
  };

  const saveToFile = async () => {
    try {
      localStorage.setItem('leglek_templates', JSON.stringify(templates));

      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ templates: templates })
      });
      
      if (res.ok) {
        alert('Leglek.Admin: Настройки сохранены в базу данных!');
      } else {
        alert('Локально сохранено, но сервер не принял файл.');
      }
    } catch (err) {
      alert('Ошибка сети. Изменения активны только в этом браузере.');
    }
  };

  return {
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
  };
};