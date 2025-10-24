export interface Category {
    category_id: string;
    name: string;
  }
  
  export interface Brand {
    brand_id: string;
    name: string;
  }
  
  export interface Attribute {
    key: string;
    value: string;
  }
  
  export interface Product {
    product_id: string;
    name: string;
    description: string;
    price: string;
    currency: string;
    sku: string;
    brand_id: string;
    category_id: string;
    attributes: string; // JSON string for attributes like color, size
    inventory_id: string;
    media_urls: string;
    status: string; // Active or Inactive
  }