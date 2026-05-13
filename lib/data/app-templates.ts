/**
 * FILE: lib/data/app-templates.ts
 */

 export interface CategoryField {
  id: string;
  label: { ru: string; tm: string };
  type: 'text' | 'number' | 'slider' | 'toggle' | 'select' | 'radio' | 'price';
  required?: boolean;
  options?: string[];
}

export interface TemplateGroup {
  id: string;
  name: string;
  categoryIds: string[];
  fields: CategoryField[];
}

export const ALL_TEMPLATES: TemplateGroup[] = [
  // --- СМАРТФОНЫ ---
  {
    id: 'tpl_smartphones',
    name: "СМАРТФОНЫ",
    categoryIds: ['el_11'], 
    fields: [
      {
        id: 'brand',
        label: { ru: 'Марка телефона', tm: 'Telefon markasy' },
        type: 'text',
        required: true
      },
      {
        id: 'memory',
        label: { ru: 'Память (ГБ)', tm: 'Ýat (GB)' },
        type: 'number'
      }
    ]
  },
    // --- ЖИВОТНЫЕ: ПИТОМЦЫ (Кошки, собаки, птицы, грызуны) ---
      {
        id: 'tpl_pets',
        name: "Домашние животные",
        categoryIds: ['an_12', 'an_13', 'an_15'], 
        fields: [
          { id: 'pet_breed', label: { ru: 'Порода', tm: 'Tukumy' }, type: 'text', required: true },
          { 
            id: 'pet_age', 
            label: { ru: 'Возраст', tm: 'Ýaşy' }, 
            type: 'select', 
            options: ['До 3 мес.', '3-6 мес.', '6-12 мес.', '1-2 года', '2-5 лет', 'Старше 5 лет'] 
          },
          { id: 'pet_gender', label: { ru: 'Пол', tm: 'Jynsy' }, type: 'select', options: ['Самец / Erkek', 'Самка / Urgaçy'] },
          { id: 'pet_passport', label: { ru: 'Ветпаспорт и прививки', tm: 'Sanjymlary' }, type: 'toggle' }
        ]
      },
    
      // --- 2. ПТИЦЫ ---
      {
        id: 'tpl_birds',
        name: "Птицы",
        categoryIds: ['an_14'],
        fields: [
          { id: 'bird_type', label: { ru: 'Вид птицы', tm: 'Guşuň görnüşi' }, type: 'text', required: true },
          { id: 'bird_age', label: { ru: 'Возраст', tm: 'Ýaşy' }, type: 'text' },
          { id: 'bird_talk', label: { ru: 'Говорящая (для попугаев)', tm: 'Gepleýän' }, type: 'toggle' }
        ]
      },
    
      // --- 3. СЕЛЬХОЗ ЖИВОТНЫЕ (КРС, МРС, Лошади) ---
      {
        id: 'tpl_farm',
        name: "Сельхоз животные",
        categoryIds: ['an_21', 'an_22', 'an_23', 'an_24', 'an_25'],
        fields: [
          { id: 'farm_breed', label: { ru: 'Порода / Линия', tm: 'Tukumy' }, type: 'text', required: true },
          { id: 'farm_age', label: { ru: 'Возраст (лет/мес)', tm: 'Ýaşy' }, type: 'text' },
          { id: 'farm_weight', label: { ru: 'Примерный вес', tm: 'Agramy' }, type: 'number', unit: 'kg' },
          { 
            id: 'farm_purpose', 
            label: { ru: 'Направление', tm: 'Ugry' }, 
            type: 'select', 
            options: ['Молочное', 'Мясное', 'Племенное', 'Рабочее'] 
          }
        ]
      },
    
      // --- 4. АКВАРИУМИСТИКА ---
      {
        id: 'tpl_aquarium',
        name: "Аквариумные рыбки и растения",
        categoryIds: ['an_11'],
        fields: [
          { id: 'aqua_type', label: { ru: 'Вид (рыбки/растения)', tm: 'Görnüşi' }, type: 'text', required: true },
          { id: 'aqua_water', label: { ru: 'Тип воды', tm: 'Suwunyň görnüşi' }, type: 'select', options: ['Пресная', 'Морская'] },
          { id: 'aqua_size', label: { ru: 'Размер (см)', tm: 'Ölçegi (sm)' }, type: 'number' }
        ]
      },
    
      // --- 5. ЭКЗОТИЧЕСКИЕ ЖИВОТНЫЕ ---
      {
        id: 'tpl_exotic',
        name: "Экзотика",
        categoryIds: ['an_16'],
        fields: [
          { id: 'exotic_name', label: { ru: 'Название вида', tm: 'Ady' }, type: 'text', required: true },
          { id: 'exotic_care', label: { ru: 'Особенности содержания', tm: 'Aýratynlyklary' }, type: 'text' }
        ]
      },
    
      // --- 6. ТОВАРЫ, КОРМА И АКСЕССУАРЫ ---
      {
        id: 'tpl_animal_products',
        name: "Товары для животных",
        categoryIds: ['an_31', 'an_32', 'an_33'],
        fields: [
          { 
            id: 'prod_cat', 
            label: { ru: 'Категория товара', tm: 'Haryt bölümi' }, 
            type: 'select', 
            options: ['Корм / Витамины', 'Клетки / Вольеры', 'Игрушки / Аксессуары', 'Гигиена / Уход'],
            required: true 
          },
          { id: 'prod_condition', label: { ru: 'Состояние', tm: 'Ýagdaýy' }, type: 'select', options: ['Новое', 'Б/У'] }
        ]
      }
    ];