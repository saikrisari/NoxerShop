import type { ApiResponse } from '../models/interfaces';
import type { Product } from '../models/interfaces';

export const fetchMainProducts = async (): Promise<ApiResponse> => {
  const res = await fetch('https://noxer-test.ru/webapp/api/products/on_main');
  return res.json();
};

export const fetchFilteredProducts = async (filters: object): Promise<{ products: Product[] }> => {
  const res = await fetch(`https://noxer-test.ru/webapp/api/products/filter`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(filters)
  });
  return res.json();
};