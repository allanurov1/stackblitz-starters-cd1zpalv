'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslation } from '@/hooks/useTranslation';

export default function HomeFooter() {
  const { t } = useTranslation();

  return (
    <footer className="w-full bg-white border-t border-[#ccc] mt-auto">
      {/* 1. ОСНОВНАЯ ЧАСТЬ ФУТЕРА */}
      <div className="max-w-[1170px] mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Колонка 1: О проекте */}
          <div className="space-y-4">
            <Link href="/" className="text-2xl font-black tracking-tighter text-[#3b5998] italic">
              LEGLEK<span className="text-slate-900">.TM</span>
            </Link>
            <p className="text-[13px] text-[#666] leading-relaxed">
              {t('footer_about', 'Первая современная площадка объявлений и новостей в Туркменистане. Покупайте и продавайте автомобили, запчасти и спецтехнику быстро и удобно.')}
            </p>
          </div>

          {/* Колонка 2: Разделы */}
          <div>
            <h4 className="text-[14px] font-bold text-[#333] mb-5 uppercase tracking-wider">
              {t('footer_sections', 'Разделы')}
            </h4>
            <ul className="space-y-3 text-[13px] font-bold text-[#3b5998]">
              <li><Link href="/cars" className="hover:underline">{t('nav_cars', 'Автомобили')}</Link></li>
              <li><Link href="/special" className="hover:underline">{t('nav_special', 'Спецтехника')}</Link></li>
              <li><Link href="/parts" className="hover:underline">{t('nav_parts', 'Автозапчасти')}</Link></li>
              <li><Link href="/news" className="hover:underline">{t('nav_news', 'Новости')}</Link></li>
            </ul>
          </div>

          {/* Колонка 3: Поддержка */}
          <div>
            <h4 className="text-[14px] font-bold text-[#333] mb-5 uppercase tracking-wider">
              {t('footer_support', 'Помощь')}
            </h4>
            <ul className="space-y-3 text-[13px] text-[#666]">
              <li><Link href="/rules" className="hover:text-[#3b5998]">{t('footer_rules', 'Правила сайта')}</Link></li>
              <li><Link href="/ads-info" className="hover:text-[#3b5998]">{t('footer_adv', 'Рекламодателям')}</Link></li>
              <li><Link href="/contact" className="hover:text-[#3b5998]">{t('footer_contacts', 'Контакты')}</Link></li>
              <li><Link href="/faq" className="hover:text-[#3b5998]">FAQ</Link></li>
            </ul>
          </div>

          {/* Колонка 4: Контакты и Приложение */}
          <div className="space-y-5">
            <h4 className="text-[14px] font-bold text-[#333] uppercase tracking-wider">
              {t('footer_apps', 'Мобильное приложение')}
            </h4>
            <div className="flex flex-col gap-3">
              <div className="bg-[#333] text-white p-2 rounded flex items-center gap-3 cursor-pointer hover:bg-black transition-all w-40">
                <span className="text-2xl">📱</span>
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase">Coming soon on</span>
                  <span className="text-[12px] font-bold">Google Play</span>
                </div>
              </div>
              <div className="bg-[#333] text-white p-2 rounded flex items-center gap-3 cursor-pointer hover:bg-black transition-all w-40">
                <span className="text-2xl">🍎</span>
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase">Coming soon on</span>
                  <span className="text-[12px] font-bold">App Store</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 2. НИЖНЯЯ ПАНЕЛЬ (COPYRIGHT) */}
      <div className="bg-[#f0f2f5] border-t border-[#ccc] py-4">
        <div className="max-w-[1170px] mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] font-bold text-[#999]">
          <div>
            © {new Date().getFullYear()} LEGLEK.TM. {t('footer_rights', 'Все права защищены.')}
          </div>
          <div className="flex gap-6 uppercase tracking-widest">
            <span className="hover:text-[#3b5998] cursor-pointer">Instagram</span>
            <span className="hover:text-[#3b5998] cursor-pointer">TikTok</span>
            <span className="hover:text-[#3b5998] cursor-pointer">Telegram</span>
          </div>
          <div className="text-[10px]">
            Design & Logic: <span className="text-[#666]">Ashgabat Dev Team</span>
          </div>
        </div>
      </div>
    </footer>
  );
}