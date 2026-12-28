import { Component, inject, input } from '@angular/core';
import { BlogPostService } from '../../blogpost/services/blog-post-service';
import { DatePipe } from '@angular/common';
import { MarkdownComponent } from 'ngx-markdown';

@Component({
  selector: 'app-blog-details',
  imports: [DatePipe, MarkdownComponent],
  templateUrl: './blog-details.html',
  styleUrl: './blog-details.css',
})
export class BlogDetails {
  private blogPostService = inject(BlogPostService);
  url = input<string | undefined>();


  blogPostRef = this.blogPostService.getAllBlogPostByUrlHandle(this.url);
  isLoading = this.blogPostRef.isLoading;
  blogPostValue = this.blogPostRef.value;
}
