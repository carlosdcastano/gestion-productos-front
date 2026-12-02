import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../../core/config/api.config';
import { Category, CategoryData, UpdateCategoryData } from './category.model';

@Service()
export class CategoriesService {
    private readonly http = inject(HttpClient);
    private readonly url = `${API_URL}/categories`;

    getAll(): Observable<Category[]> {
        return this.http.get<Category[]>(this.url);
    }

    getById(id: string): Observable<Category> {
        return this.http.get<Category>(`${this.url}/${id}`);
    }

    create(data: CategoryData): Observable<Category> {
        return this.http.post<Category>(this.url, data);
    }

    update(id: string, data: UpdateCategoryData): Observable<Category> {
        return this.http.patch<Category>(`${this.url}/${id}`, data);
    }

    remove(id: string): Observable<void> {
        return this.http.delete<void>(`${this.url}/${id}`);
    }
}
