'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddNewsPage() {
  const router = useRouter();
  const [lang, setLang] = useState<'tm' | 'ru'>('tm');
  const [titleTm, setTitleTm] = useState('');
  const [titleRu, setTitleRu] = useState('');
  const [contentTm, setContentTm] = useState('');
  const [contentRu, setContentRu] = useState('');
  const [category, setCategory] = useState('Экономика');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!titleTm || !titleRu) {
      alert('Ковус, заполни заголовки на обоих языках!');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          titleTm, titleRu,
          contentTm, contentRu,
          category,
        }),
      });

      if (response.ok) {
        alert('✅ Успешно! Новость сохранена в news_db.json');
        router.push('/'); // После сохранения сразу идем смотреть результат на главной
      }
    } catch (err) {
      alert('Ошибка при связи с сервером');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-10 font-sans">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-black text-slate-900 uppercase italic">Новая публикация</h1>
        <button 
          onClick={handleSave}
          disabled={loading}
          className={`${loading ? 'bg-slate-300' : 'bg-emerald-500 hover:bg-emerald-600'} text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest transition-all shadow-xl active:scale-95`}
        >
          {loading ? 'Запись...' : 'Опубликовать 🚀'}
        </button>
      </div>

      {/* Переключатель языков и Категория */}
      <div className="flex gap-4 mb-8">
        <div className="flex p-1 bg-slate-100 rounded-2xl">
          <button onClick={() => setLang('tm')} className={`px-6 py-2 rounded-xl font-bold transition-all ${lang === 'tm' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400'}`}>TM</button>
          <button onClick={() => setLang('ru')} className={`px-6 py-2 rounded-xl font-bold transition-all ${lang === 'ru' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400'}`}>RU</button>
        </div>
        
        <select 
          value={category} 
          onChange={(e) => setCategory(e.target.value)}
          className="bg-slate-100 border-none rounded-2xl px-6 py-2 font-bold text-slate-600 focus:ring-2 focus:ring-emerald-500 outline-none"
        >
          <option>Экономика</option>
          <option>Авто</option>
          <option>Технологии</option>
          <option>Спорт</option>
        </select>
      </div>

      {/* Поля ввода */}
      <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-2xl space-y-8">
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 ml-2">Заголовок ({lang.toUpperCase()})</label>
          <input 
            type="text"
            value={lang === 'tm' ? titleTm : titleRu}
            onChange={(e) => lang === 'tm' ? setTitleTm(e.target.value) : setTitleRu(e.target.value)}
            className="w-full bg-slate-50 border-none rounded-2xl px-6 py-5 text-xl font-bold text-slate-800 placeholder-slate-200 outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
            placeholder="Введите текст..."
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 ml-2">Основной контент ({lang.toUpperCase()})</label>
          <textarea 
            rows={8}
            value={lang === 'tm' ? contentTm : contentRu}
            onChange={(e) => lang === 'tm' ? setContentTm(e.target.value) : setContentRu(e.target.value)}
            className="w-full bg-slate-50 border-none rounded-[30px] px-6 py-5 text-lg font-medium text-slate-600 placeholder-slate-200 outline-none focus:ring-2 focus:ring-emerald-500 transition-all resize-none"
            placeholder="О чем расскажем сегодня?"
          />
        </div>
      </div>
    </div>
  );
}