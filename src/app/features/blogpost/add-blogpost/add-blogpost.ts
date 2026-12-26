import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
import { BlogPostService } from '../services/blog-post-service';
import { AddBlogpostRequest } from '../models/blogpost.model';
import { Router } from '@angular/router';
import { MarkdownComponent } from 'ngx-markdown';

@Component({
  selector: 'app-add-blogpost',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule, MarkdownComponent],
  templateUrl: './add-blogpost.html',
  styleUrl: './add-blogpost.css',
})
export class AddBlogpost {
  private blogPostService = inject(BlogPostService);
  router = inject(Router);

  addBlogPostForm = new FormGroup({
    title: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3), Validators.maxLength(30)]
    }),
    shortDescription: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(10), Validators.maxLength(100)]
    }),
    content: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(10)]
    }),
    featuredImageUrl: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)]
    }),
    urlHandle: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)]
    }),
    publishedDate: new FormControl<string>(new Date().toISOString().split('T')[0], {
      nonNullable: true,
      validators: [Validators.required]
    }),
    author: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(50)]
    }),
    isVisible: new FormControl<boolean>(true, {
      nonNullable: true
    })
  });

  onSubmit() {
    const formRawValue = this.addBlogPostForm.getRawValue();
    const requestDto: AddBlogpostRequest = {
      title: formRawValue.title,
      shortDescription: formRawValue.shortDescription,
      content: formRawValue.content,
      author: formRawValue.author,
      urlHandle: formRawValue.urlHandle,
      featuredImageUrl: formRawValue.featuredImageUrl,
      publishedDate: new Date(formRawValue.publishedDate),
      isVisible: formRawValue.isVisible
    };
    this.blogPostService.createBlogPost(requestDto).subscribe({
      next: (response) => {
        console.log(response);
        this.router.navigate(['/admin/blogposts']);
      },
      error: () => {
        console.error("Something went wrong!");
      }
    });
  }
}
