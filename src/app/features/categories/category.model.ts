export interface Category {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}

/** Datos que se envían al backend para crear o editar una categoría. */
export interface CategoryData {
  name: string;
  description?: string;
}

export type UpdateCategoryData = Partial<CategoryData>;