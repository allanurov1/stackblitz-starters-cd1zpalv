'use client';
import { categories, products } from '@/lib/store';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function CategoryPage() {
  const { id } = useParams();
  const [mounted, setMounted] = useState(false);
  const [currentCat, setCurrentCat] = useState<any>(null);

  useEffect(() => {
    const findCat = (nodes: any[]): any => {
      for (let node of nodes) {
        if (node.id === id) return node;
        if (node.children) {
          const found = findCat(node.children);
          if (found) return found;
        }
      }
      return null;
    };
    setCurrentCat(findCat(categories));
    setMounted(true);
  }, [id]);

  if (!mounted || !currentCat) return <div className="min-h-screen bg-[#f4f7f6]" />;

  const catProducts = products.filter((p: any) => p.categoryId === id);

  return (
    <div className="min-h-screen bg-[#f4f7f6] font-sans">
      <header className="bg-white border-b border-gray-100 p-8 sticky top-0 z-50 backdrop-blur-md bg-white/80">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-emerald-600 font-black uppercase text-[10px] tracking-widest bg-emerald-50 px-6 py-3 rounded-xl hover:bg-emerald-600 hover:text-white transition-all">← Baş Sahypa</Link>
          <h1 className="text-3xl font-black italic tracking-tighter">{currentCat.icon} {currentCat.name}</h1>
          <div className="w-20 hidden md:block"></div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {currentCat.children && currentCat.children.length > 0 && (
          <div className="mb-16">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mb-8 text-center">Podkategoriýalar</p>
            <div className="flex flex-wrap justify-center gap-4">
              {currentCat.children.map((sub: any) => (
                <Link key={sub.id} href={`/category/${sub.id}`} className="bg-white px-10 py-5 rounded-[25px] font-black text-xs uppercase tracking-widest text-gray-700 shadow-sm hover:shadow-xl hover:text-emerald-600 transition-all border border-white">
                  {sub.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {catProducts.length > 0 ? (
            catProducts.map((p: any) => (
              <Link key={p.id} href={`/product/${p.id}`} className="bg-white rounded-[45px] overflow-hidden shadow-sm border border-gray-50 group hover:shadow-2xl transition-all">
                <div className="h-64 bg-gray-100 relative overflow-hidden">
                  <img src={p.image || 'https://via.placeholder.com/400x300?text=Leglek.tm'} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={p.title} />
                </div>
                <div className="p-8">
                  <h3 className="font-black text-xl mb-2 group-hover:text-emerald-600 transition-colors leading-tight">{p.title}</h3>
                  <p className="text-emerald-600 font-black text-2xl italic">{p.price}</p>
                  <div className="mt-6 pt-6 border-t border-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Aşgabat | Täze
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full py-40 text-center bg-white rounded-[60px] border border-dashed border-gray-200">
              <span className="text-6xl mb-6 block">📂</span>
              <p className="text-gray-400 font-black uppercase tracking-[0.3em] text-xs">Bu bölümde entek bildiriş ýok</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}