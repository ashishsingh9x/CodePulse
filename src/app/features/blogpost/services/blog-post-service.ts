import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable, InputSignal } from '@angular/core';
import { AddBlogpostRequest, Blogpost, UpdateBlogpostRequest } from '../models/blogpost.model';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BlogPostService {
  private http = inject(HttpClient)
  apiBaseUrl = environment.apiBaseUrl;

  createBlogPost(data: AddBlogpostRequest) :Observable<Blogpost> {
    return this.http.post<Blogpost>(`${this.apiBaseUrl}/api/blogposts`, data, { withCredentials: true });
  }

  getAllBlogPost(): HttpResourceRef<Blogpost[] | undefined> {
    return httpResource<Blogpost[]>(() => `${this.apiBaseUrl}/api/blogposts`);
  }

  getAllBlogPostById(id: InputSignal<string | undefined>): HttpResourceRef<Blogpost | undefined> {
    return httpResource<Blogpost>(() => `${this.apiBaseUrl}/api/blogposts/${id()}`);
  }

  getAllBlogPostByUrlHandle(urlHandle: InputSignal<string | undefined>): HttpResourceRef<Blogpost | undefined> {
    return httpResource<Blogpost>(() => `${this.apiBaseUrl}/api/blogposts/${urlHandle()}`);
  }

  updateBlogPost(id: string, body: UpdateBlogpostRequest): Observable<Blogpost> {
    return this.http.put<Blogpost>(`${this.apiBaseUrl}/api/blogposts/${id}`, body, { withCredentials: true });
  }

  deleteBlogPost(id: string): Observable<Blogpost> {
    return this.http.delete<Blogpost>(`${this.apiBaseUrl}/api/blogposts/${id}`, { withCredentials: true });
  }
}
