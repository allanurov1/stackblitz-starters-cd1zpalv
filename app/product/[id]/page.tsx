'use client';
import { products } from '@/lib/store';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function ProductPage() {
  const { id } = useParams();
  const [mounted, setMounted] = useState(false);
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    const found = products.find((p: any) => p.id.toString() === id);
    setProduct(found);
    setMounted(true);
  }, [id]);

  if (!mounted) return null;
  if (!product) return <div className="min-h-screen flex items-center justify-center font-black italic text-2xl">Haryt tapylmady 🦢</div>;

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <header className="bg-white p-8 border-b">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="bg-slate-100 px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest">← Yza</Link>
          <span className="text-xl font-black italic">Leglek<span className="text-emerald-600">.tm</span></span>
          <div className="w-20"></div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="bg-white rounded-[50px] shadow-2xl overflow-hidden border border-white flex flex-col md:flex-row">
          
          <div className="md:w-1/2 h-[500px] bg-slate-50">
            <img src={product.image} className="w-full h-full object-cover" alt={product.title} />
          </div>

          <div className="md:w-1/2 p-12 flex flex-col justify-center">
            <h1 className="text-4xl font-black text-slate-900 mb-2 leading-tight">{product.title}</h1>
            <div className="text-5xl font-black text-emerald-600 italic mb-8 tracking-tighter">{product.price}</div>

            {/* ДИНАМИЧЕСКИЕ ХАРАКТЕРИСТИКИ */}
            {product.specs && Object.keys(product.specs).length > 0 && (
              <div className="grid grid-cols-2 gap-3 mb-8">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-[9px] font-black uppercase text-slate-400 mb-1 tracking-widest">{key}</p>
                    <p className="font-bold text-slate-700">{value}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="bg-slate-50 p-6 rounded-3xl mb-8 border border-slate-100">
              <p className="text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest">Haryt barada:</p>
              <p className="text-slate-700 leading-relaxed font-medium">{product.description || 'Goşmaça maglumat ýok.'}</p>
            </div>

            <a href={`tel:${product.phone}`} className="block w-full py-6 bg-emerald-600 text-white rounded-[25px] text-center font-black text-2xl shadow-xl shadow-emerald-100 hover:scale-[1.02] transition-transform">
              {product.phone}
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}