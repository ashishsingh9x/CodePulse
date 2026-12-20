import { Component, effect, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryService } from '../services/category-service';
import { AddCategoryRequest } from '../models/category.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-category',
  imports: [ReactiveFormsModule],
  templateUrl: './add-category.html',
  styleUrl: './add-category.css',
})
export class AddCategory {
  private router = inject(Router);
  constructor() {
    effect(() => {
      if (this.categoryService.addCategoryStatus() == 'success') {
        this.categoryService.addCategoryStatus.set('idle');
        this.router.navigate(['/admin/categories'])
      }
      if (this.categoryService.addCategoryStatus() == 'error') {
        console.log('Error');
      }
    })
  }

  private categoryService = inject(CategoryService);
  addcategoryFormGroup = new FormGroup({
    name: new FormControl<string>('', { nonNullable: true, 
      validators: [Validators.required, Validators.maxLength(50)]}),
    urlHandle: new FormControl<string>('', { nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)]})
  });

  get nameFormControl() {
    return this.addcategoryFormGroup.controls.name;
  }

  get urlHandleFormControl() {
    return this.addcategoryFormGroup.controls.urlHandle;
  }

  onSubmit() {
    const addcategoryFormValue = this.addcategoryFormGroup.getRawValue();
    const addCategoryRequestDto: AddCategoryRequest = ({
      name: addcategoryFormValue.name,
      urlHandle: addcategoryFormValue.urlHandle
    })
    this.categoryService.addCategory(addCategoryRequestDto);
  }
}
