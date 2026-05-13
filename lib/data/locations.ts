// lib/data/locations.ts

export interface Location {
  id: string;
  name: string; // Теперь это просто строка (RU)
  parentId: string | null;
  type: 'state_city' | 'region' | 'district' | 'city' | 'center';
}

export const TURKMENISTAN_LOCATIONS: Location[] = [
  // I. ГОРОДА ГОСУДАРСТВЕННОГО ЗНАЧЕНИЯ
  { id: 'as', name: 'г. Ашхабад', parentId: null, type: 'state_city' },
  { id: 'as_berk', name: 'Беркарарлыкский этрап', parentId: 'as', type: 'district' },
  { id: 'as_bagt', name: 'Багтыярлыкский этрап', parentId: 'as', type: 'district' },
  { id: 'as_buz', name: 'Безмеинский этрап', parentId: 'as', type: 'district' },
  { id: 'as_kop', name: 'Копетдагский этрап', parentId: 'as', type: 'district' },

  { id: 'ar', name: 'г. Аркадаг', parentId: null, type: 'state_city' },

  // II. ВЕЛАЯТЫ
  { id: 'ah', name: 'Ахалский велаят', parentId: null, type: 'region' },
  { id: 'ah_center', name: 'г. Аннау (Центр)', parentId: 'ah', type: 'center' },
  { id: 'ah_tej_city', name: 'г. Теджен (на правах этрапа)', parentId: 'ah', type: 'district' },
  { id: 'ah_ak', name: 'Ак бугдайский этрап', parentId: 'ah', type: 'district' },
  { id: 'ah_bab', name: 'Бабадайханский этрап', parentId: 'ah', type: 'district' },
  { id: 'ah_bah', name: 'Бахерденский этрап', parentId: 'ah', type: 'district' },
  { id: 'ah_gok', name: 'Геоктепинский этрап', parentId: 'ah', type: 'district' },
  { id: 'ah_kaka', name: 'Какинский этрап', parentId: 'ah', type: 'district' },
  { id: 'ah_sar', name: 'Серахсский этрап', parentId: 'ah', type: 'district' },
  { id: 'ah_tej', name: 'Тедженский этрап', parentId: 'ah', type: 'district' },

  // 2. БАЛКАНСКИЙ ВЕЛАЯТ
  { id: 'bn', name: 'Балканский велаят', parentId: null, type: 'region' },
  { id: 'bn_center', name: 'г. Балканабат (Центр)', parentId: 'bn', type: 'center' },
  { id: 'bn_tsh', name: 'г. Туркменбаши (на правах этрапа)', parentId: 'bn', type: 'district' },
  { id: 'bn_ber', name: 'Берекетский этрап', parentId: 'bn', type: 'district' },
  { id: 'bn_esen', name: 'Эсенгулыйский этрап', parentId: 'bn', type: 'district' },
  { id: 'bn_etr', name: 'Этрекский этрап', parentId: 'bn', type: 'district' },
  { id: 'bn_gyz', name: 'Гызыларбатский этрап', parentId: 'bn', type: 'district' },
  { id: 'bn_mag', name: 'Махтумкулийский этрап', parentId: 'bn', type: 'district' },
  { id: 'bn_tby', name: 'Туркменбашинский этрап', parentId: 'bn', type: 'district' },

  // 3. ДАШОГУЗСКИЙ ВЕЛАЯТ
  { id: 'dz', name: 'Дашогузский велаят', parentId: null, type: 'region' },
  { id: 'dz_center', name: 'г. Дашогуз (Центр)', parentId: 'dz', type: 'center' },
  { id: 'dz_kon_city', name: 'г. Кёнеургенч (на правах этрапа)', parentId: 'dz', type: 'district' },
  { id: 'dz_akd', name: 'Акдепинский этрап', parentId: 'dz', type: 'district' },
  { id: 'dz_bol', name: 'Болдумсазский этрап', parentId: 'dz', type: 'district' },
  { id: 'dz_gor', name: 'Героглыевский этрап', parentId: 'dz', type: 'district' },
  { id: 'dz_gub', name: 'Губадагский этрап', parentId: 'dz', type: 'district' },
  { id: 'dz_kon', name: 'Кёнеургенчский этрап', parentId: 'dz', type: 'district' },
  { id: 'dz_ruh', name: 'Рухубелентский этрап', parentId: 'dz', type: 'district' },
  { id: 'dz_stb', name: 'этр. им. С. Туркменбаши', parentId: 'dz', type: 'district' },
  { id: 'dz_shab', name: 'Шабатский этрап', parentId: 'dz', type: 'district' },

  // 4. ЛЕБАПСКИЙ ВЕЛАЯТ
  { id: 'lb', name: 'Лебапский велаят', parentId: null, type: 'region' },
  { id: 'lb_center', name: 'г. Туркменабат (Центр)', parentId: 'lb', type: 'center' },
  { id: 'lb_char', name: 'Чарджевский этрап', parentId: 'lb', type: 'district' },
  { id: 'lb_darg', name: 'Дарганатинский этрап', parentId: 'lb', type: 'district' },
  { id: 'lb_danw', name: 'Дяневский этрап', parentId: 'lb', type: 'district' },
  { id: 'lb_hal', name: 'Халачский этрап', parentId: 'lb', type: 'district' },
  { id: 'lb_hoj', name: 'Ходжамбазский этрап', parentId: 'lb', type: 'district' },
  { id: 'lb_ker', name: 'Керкинский этрап', parentId: 'lb', type: 'district' },
  { id: 'lb_koy', name: 'Койтендагский этрап', parentId: 'lb', type: 'district' },
  { id: 'lb_say', name: 'Саятский этрап', parentId: 'lb', type: 'district' },

  // 5. МАРЫЙСКИЙ ВЕЛАЯТ
  { id: 'mr', name: 'Марыйский велаят', parentId: null, type: 'region' },
  { id: 'mr_center', name: 'г. Мары (Центр)', parentId: 'mr', type: 'center' },
  { id: 'mr_bay_city', name: 'г. Байрамали (на правах этрапа)', parentId: 'mr', type: 'district' },
  { id: 'mr_bay_e', name: 'Байрамалийский этрап', parentId: 'mr', type: 'district' },
  { id: 'mr_gar', name: 'Каракумский этрап', parentId: 'mr', type: 'district' },
  { id: 'mr_mar', name: 'Марыйский этрап', parentId: 'mr', type: 'district' },
  { id: 'mr_mur', name: 'Мургапский этрап', parentId: 'mr', type: 'district' },
  { id: 'mr_sak', name: 'Сакарчагинский этрап', parentId: 'mr', type: 'district' },
  { id: 'mr_tag', name: 'Тахтабазарский этрап', parentId: 'mr', type: 'district' },
  { id: 'mr_tgl', name: 'Туркменкалинский этрап', parentId: 'mr', type: 'district' },
  { id: 'mr_wek', name: 'Векилбазарский этрап', parentId: 'mr', type: 'district' },
  { id: 'mr_yol', name: 'Иолотанский этрап', parentId: 'mr', type: 'district' },
];

export const locations = TURKMENISTAN_LOCATIONS;
export default TURKMENISTAN_LOCATIONS;