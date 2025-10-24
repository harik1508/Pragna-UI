export interface Product {
  product_id: string;
  name: string;
  description: string;
  price: string;
  currency: string;
  sku: string;
  brand_id: string;
  category_id: string;
  attributes: Attribute[];
  inventory_id: string;
  media_urls: string[];
  status: string;
}

export interface Brand {
  brand_id: string;
  name: string;
  id: string;
}

export interface Category {
  category_id: string;
  name: string;
  id: string;
}

export interface Attribute {
  key: string;
  value: string;
}

export const getStoredProducts = (): Product[] =>
  JSON.parse(localStorage.getItem('products') || '[]');

export const saveProducts = (products: Product[]) =>
  localStorage.setItem('products', JSON.stringify(products));

export const getStoredBrands = (): Brand[] =>
  JSON.parse(localStorage.getItem('brands') || '[]');

export const saveBrands = (brands: Brand[]) =>
  localStorage.setItem('brands', JSON.stringify(brands));

export const getStoredCategories = (): Category[] =>
  JSON.parse(localStorage.getItem('categories') || '[]');

export const saveCategories = (categories: Category[]) =>
  localStorage.setItem('categories', JSON.stringify(categories));
