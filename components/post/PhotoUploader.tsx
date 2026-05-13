'use client';
import React, { useState } from 'react';

interface PhotoUploaderProps {
  limit: number;
}

export default function PhotoUploader({ limit }: PhotoUploaderProps) {
  const [photos, setPhotos] = useState<string[]>([]);

  const handleUpload = () => {
    if (photos.length >= limit) {
      alert(`Maksimum ${limit} surat goşup bilersiňiz`);
      return;
    }
    // Логика выбора файла (заглушка)
    setPhotos([...photos, 'new-photo-url']);
  };

  return (
    <div className="space-y-4">
      <div 
        onClick={handleUpload}
        className="p-10 border-4 border-dashed border-slate-100 rounded-[50px] flex flex-col items-center justify-center group hover:border-emerald-400 hover:bg-emerald-50/30 transition-all cursor-pointer"
      >
        <span className="text-5xl mb-3 group-hover:scale-110 transition-transform">📸</span>
        <span className="font-black text-slate-400 uppercase text-[10px] tracking-widest">Surat goşuň</span>
        <span className="text-[9px] text-slate-300 mt-1 uppercase font-bold text-center">
          Maksimum: {limit} surat
        </span>
      </div>
      
      {photos.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {photos.map((p, i) => (
            <div key={i} className="w-20 h-20 bg-slate-100 rounded-2xl flex-shrink-0" />
          ))}
        </div>
      )}
    </div>
  );
}