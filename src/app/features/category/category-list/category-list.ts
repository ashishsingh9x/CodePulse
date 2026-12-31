import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../services/category-service';

@Component({
  selector: 'app-category-list',
  imports: [RouterLink],
  templateUrl: './category-list.html',
  styleUrl: './category-list.css',
})
export class CategoryList {
  private categoryService = inject(CategoryService);
  private query = signal<string | undefined>(undefined);
  private sortBy = signal<string | undefined>(undefined);
  private sortDirection = signal<string | undefined>(undefined);
  private getAllCategoriesRef = this.categoryService.getAllCategories(
    this.query,
    this.sortBy,
    this.sortDirection
  );

  isLoading = this.getAllCategoriesRef.isLoading;
  isError = this.getAllCategoriesRef.error;
  value = this.getAllCategoriesRef.value;

  onSearch(queryText: string) {
    this.query.set(queryText || undefined);
  }

  sort(sortBy: string, sortDirection: string) {
    this.sortBy.set(sortBy);
    this.sortDirection.set(sortDirection);
  }
}
