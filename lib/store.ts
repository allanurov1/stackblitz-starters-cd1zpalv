import { initialCategories, Category } from './data/categories';
import { MASTER_TEMPLATES } from './data/master-templates';

// СПЕЦИАЛЬНАЯ СТРОЧКА ДЛЯ ИСПРАВЛЕНИЯ ОШИБКИ В ТЕРМИНАЛЕ
export const initialTemplates = MASTER_TEMPLATES;

// Типы данных
export interface Field {
  id: string;
  label: { tm: string; ru: string };
  type: string;
  options?: string[];
}

export interface Product {
  id: number;
  title: string;
  price: string;
  categoryId: string;
  image: string;
  phone: string;
  description: string;
  specs?: Record<string, string>;
}

// Состояние приложения
export let categories: Category[] = initialCategories;
export let templates: any[] = MASTER_TEMPLATES; 
export let products: Product[] = [];

// Логика инициализации (Загрузка из памяти браузера)
if (typeof window !== 'undefined') {
  try {
    const c = localStorage.getItem('leglek_v4_cats'); if (c) categories = JSON.parse(c);
    const t = localStorage.getItem('leglek_v4_temps'); if (t) templates = JSON.parse(t);
    const p = localStorage.getItem('leglek_v4_prods'); if (p) products = JSON.parse(p);
  } catch (e) {
    console.error("LocalStorage error:", e);
  }
}

// Функции управления данными
export const saveCategories = (nc: Category[]) => {
  categories = nc;
  localStorage.setItem('leglek_v4_cats', JSON.stringify(nc));
};

export const saveTemplates = (nt: any[]) => {
  templates = nt;
  localStorage.setItem('leglek_v4_temps', JSON.stringify(nt));
};

export const addProduct = (p: Product) => {
  products = [...products, p];
  localStorage.setItem('leglek_v4_prods', JSON.stringify(products));
};

export const deleteProductFromStore = (id: number) => {
  products = products.filter(x => x.id !== id);
  localStorage.setItem('leglek_v4_prods', JSON.stringify(products));
};