'use client';
import { useState, useEffect } from 'react';

export default function UIStringsPage() {
  const [list, setList] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/translations/ui')
      .then(res => res.ok ? res.json() : {})
      .then(data => {
        setList(data);
        setLoading(false);
      })
      .catch(() => {
        setList({});
        setLoading(false);
      });
  }, []);

  const save = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/translations/ui', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(list)
      });
      if (res.ok) alert('Сохранено в стандарте TM');
    } catch (e) {
      alert('Ошибка сохранения');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-10 text-slate-400">Загрузка...</div>;

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-black uppercase italic">Перевод интерфейса (TM)</h1>
        <button 
          onClick={save}
          disabled={saving}
          className="bg-emerald-500 text-white px-8 py-3 rounded-xl font-black text-xs uppercase hover:bg-slate-900 transition-all disabled:opacity-50"
        >
          {saving ? 'Сохранение...' : 'Сохранить все'}
        </button>
      </div>

      <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="p-4 text-[10px] font-black uppercase text-slate-400">Ключ</th>
              <th className="p-4 text-[10px] font-black uppercase text-slate-400 w-1/3">RU</th>
              <th className="p-4 text-[10px] font-black uppercase text-slate-400 w-1/3">TM</th>
            </tr>
          </thead>
          <tbody>
            {Object.keys(list).map((key) => (
              <tr key={key} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                <td className="p-4 font-mono text-[10px] text-emerald-600 font-bold">{key}</td>
                <td className="p-4 text-sm font-bold text-slate-700">{list[key].ru}</td>
                <td className="p-4">
                  <input 
                    type="text" 
                    value={list[key].tm || ''} 
                    onChange={(e) => setList({
                      ...list,
                      [key]: { ...list[key], tm: e.target.value }
                    })}
                    className="w-full bg-slate-50 border border-slate-100 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}