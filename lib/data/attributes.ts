export interface Attribute {
  id: string;
  categoryId: string;
  label: string;
  type: 'number' | 'text' | 'select';
  options?: string[];
}

export const defaultAttributes: Attribute[] = [
  { id: 'year', categoryId: 'tr', label: 'Ýyly', type: 'number' },
  { id: 'mileage', categoryId: 'tr', label: 'Probeg (km)', type: 'number' },
  { id: 'rooms', categoryId: 're', label: 'Otag sany', type: 'number' }
];