import { Component, computed, inject, signal } from '@angular/core';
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
  pageNumber = signal<number | undefined>(1);
  private pageSize = signal<number | undefined>(10);

  totalNumberRef = this.categoryService.getCategoryCount();
  totalCount = this.totalNumberRef.value;
  pages = computed(() => {
    const count = this.totalCount() ?? 0;
    const pageSize = this.pageSize() ?? 10;

    return Array.from({ length: Math.ceil(count / pageSize) }, (_, index) => index + 1);
  });
  
  private getAllCategoriesRef = this.categoryService.getAllCategories(
    this.query,
    this.sortBy,
    this.sortDirection,
    this.pageNumber,
    this.pageSize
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

  goToPage(page: number) {
    this.pageNumber.set(page);
  }

  previousPage() {
    const currentPage = this.pageNumber() ?? 1;
    this.pageNumber.set(Math.max(1, currentPage - 1));
  }

  nextPage() {
    const currentPage = this.pageNumber() ?? 1;
    this.pageNumber.set(Math.min(this.pages().length, currentPage + 1));
  }
}
