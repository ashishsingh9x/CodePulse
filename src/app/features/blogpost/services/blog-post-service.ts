import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AddBlogpostRequest, Blogpost } from '../models/blogpost.model';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BlogPostService {
  private http = inject(HttpClient)
  apiBaseUrl = environment.apiBaseUrl;

  createBlogPost(data: AddBlogpostRequest) :Observable<Blogpost> {
    return this.http.post<Blogpost>(`${this.apiBaseUrl}/api/blogposts`, data);
  }

  getAllBlogPost(): HttpResourceRef<Blogpost[] | undefined> {
    return httpResource<Blogpost[]>(() => `${this.apiBaseUrl}/api/blogposts`);
  }
}
