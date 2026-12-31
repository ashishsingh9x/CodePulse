import { HttpClient, HttpParams, httpResource } from '@angular/common/http';
import { inject, Injectable, InputSignal, Signal, signal } from '@angular/core';
import { AddCategoryRequest, Category, EditCategoryRequest } from '../models/category.model';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private http = inject(HttpClient);
  private apiBaseUrl: string = environment.apiBaseUrl;
  addCategoryStatus = signal<'idle' | 'loading' | 'success' | 'error'>('idle');
  updateCategoryStatus = signal<'idle' | 'loading' | 'success' | 'error'>('idle');

  addCategory(category: AddCategoryRequest) {
    this.addCategoryStatus.set('loading');
    this.http.post<void>(`${this.apiBaseUrl}/api/Categories`, category, 
      { withCredentials: true }).subscribe({
      next: () => {
        this.addCategoryStatus.set('success');
      },
      error: () => {
        this.addCategoryStatus.set('error');
      }
    });
  }

  getAllCategories(query?: Signal<string | undefined>, 
                  sortBy?: Signal<string | undefined>, 
                  sortDirection?: Signal<string | undefined>,
                  pageNumber?: Signal<number | undefined>,
                  pageSize?: Signal<number | undefined>) {
    return httpResource<Category[]>(() => {
      let params = new HttpParams();
      const searchQuery = query?.()?.trim();
      const sortByQuery = sortBy?.();
      const sortDirectionQuery = sortDirection?.();
      const pageNumberQuery = pageNumber?.();
      const pageSizeQuery = pageSize?.();

      if (searchQuery) {
        params = params.append('query', searchQuery);
      }

      if (sortByQuery) {
        params = params.append('sortBy', sortByQuery);
      }

      if (sortDirectionQuery) {
        params = params.append('sortDirection', sortDirectionQuery);
      }

      if (pageNumberQuery) {
        params = params.append('pageNumber', pageNumberQuery);
      }

      if (pageSizeQuery) {
        params = params.append('pageSize', pageSizeQuery);
      }

      return {
        url: `${this.apiBaseUrl}/api/categories`,
        params
      };
    });
  }

  getCategoryById(id: InputSignal<string | undefined>) {
    return httpResource<Category>(() => `${this.apiBaseUrl}/api/categories/${id()}`);
  }

  getCategoryCount() {
    return httpResource<number>(() => `${this.apiBaseUrl}/api/categories/count`);
  }

  updateCategory(id: string, updateCategoryRequestDto: EditCategoryRequest) {
    this.updateCategoryStatus.set('loading');
    this.http.put<void>(`${this.apiBaseUrl}/api/categories/${id}`, updateCategoryRequestDto,
      { withCredentials: true }
    ).subscribe({
      next: () => {
        this.updateCategoryStatus.set('success');
      },
      error: () => {
        this.updateCategoryStatus.set('error');
      }
    });
  }

  deleteCategory(id: string) {        
    return this.http.delete<void>(`${this.apiBaseUrl}/api/categories/${id}`, { withCredentials: true });
  }
}
