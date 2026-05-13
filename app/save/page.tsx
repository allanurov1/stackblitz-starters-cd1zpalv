'use client';

import { useState } from 'react';

export default function DeepRecoveryPage() {
  const [passphrase, setPassphrase] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const securePoem = `Достойно, главное, достойно...`; // (Полный текст стихотворения)

  const handleDeepExport = async () => {
    // Проверка ключа (удали trim() если в ключе есть пробелы)
    if (passphrase.length < 50) { 
      setError('Ключ слишком короткий или неверен.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/backup');
      if (!response.ok) throw new Error('Ошибка сервера');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `LEGLEK_FULL_DNA_${new Date().toISOString().slice(0,10)}.txt`;
      link.click();
    } catch (err) {
      setError('Сбой связи с ядром сервера.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-emerald-500 p-10 font-mono">
      <div className="max-w-4xl mx-auto border border-emerald-900/30 p-10 rounded-[40px] bg-[#0a0a0a]">
        <h1 className="text-3xl font-black mb-8 italic italic uppercase tracking-tighter">Total System Scanner</h1>
        
        <textarea
          value={passphrase}
          onChange={(e) => setPassphrase(e.target.value)}
          placeholder="Введите поэтический ключ для глубокого сканирования всех файлов проекта..."
          className="w-full h-64 bg-black border border-emerald-900/50 rounded-3xl p-6 text-xs mb-8 outline-none focus:border-emerald-500 transition-all"
        />

        <button 
          disabled={loading}
          onClick={handleDeepExport}
          className="w-full py-6 bg-emerald-600 text-black font-black uppercase rounded-2xl hover:bg-emerald-400 transition-all active:scale-95 disabled:opacity-50"
        >
          {loading ? 'ИДЕТ ГЛУБОКОЕ СКАНЕРОВАНИЕ...' : 'СКАЧАТЬ ПОЛНЫЙ ДНК ПРОЕКТА'}
        </button>

        {error && <p className="mt-4 text-red-500 text-center text-xs animate-pulse uppercase">{error}</p>}
      </div>
    </div>
  );
}