import { Component, effect, inject, input } from '@angular/core';
import { CategoryService } from '../services/category-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EditCategoryRequest } from '../models/category.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edit-category',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-category.html',
  styleUrl: './edit-category.css',
})
export class EditCategory {

  constructor() {
    effect(() => {
      if(this.categoryService.updateCategoryStatus() === 'success') {
        this.categoryService.updateCategoryStatus.set('idle');
        this.router.navigate(['/admin/categories'])
      }
      if(this.categoryService.updateCategoryStatus() === 'error') {
        this.categoryService.updateCategoryStatus.set('idle');
        console.error('Something went wrong');
      }
    })
  }

  id = input<string>();

  private categoryService = inject(CategoryService);
  private router = inject(Router);
  editcategoryFormGroup = new FormGroup({
    name: new FormControl<string>('', { nonNullable: true, 
      validators: [Validators.required, Validators.maxLength(50)]}),
    urlHandle: new FormControl<string>('', { nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)]})
  });

  get nameFormControl() {
    return this.editcategoryFormGroup.controls.name;
  }

  get urlHandleFormControl() {
    return this.editcategoryFormGroup.controls.urlHandle;
  }

  categoryRef = this.categoryService.getCategoryById(this.id);
  categoryValue = this.categoryRef.value;

  effectRef = effect(() => {
    this.editcategoryFormGroup.controls.name.patchValue(this.categoryValue()?.name ?? '');
    this.editcategoryFormGroup.controls.urlHandle.patchValue(this.categoryValue()?.urlHandle ?? '');
  })

  onSubmit() {
    const id = this.id();
    if (!this.editcategoryFormGroup.valid || !id)
      return;

    const formRawValue = this.editcategoryFormGroup.getRawValue();
    const updateCategoryRequestDto: EditCategoryRequest = {
      name: formRawValue.name,
      urlHandle: formRawValue.urlHandle
    }
    this.categoryService.updateCategory(id, updateCategoryRequestDto);
  }

  deleteCategory() {
    const id = this.id();
    if (!id)
        return;
    this.categoryService.deleteCategory(id).subscribe({
      next: () => {
        this.router.navigate(['/admin/categories']);
      },
      error: () => {
        console.error('Something went wrong');
      }
    });
  }
}
