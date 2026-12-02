import { Category } from '../categories/category.model';

export interface ProductImage {
  id: string;
  url: string;
  order: number;
}

/** Forma de un producto tal como lo devuelve el backend. */
export interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  categoryId: string;
  category: Category;
  images: ProductImage[];
  createdAt: string;
  updatedAt: string;
}

/** Respuesta paginada de GET /products. */
export interface Paginated<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
