import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { BlogImage } from '../models/image.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ImageSelectorService {
  private http = inject(HttpClient);
  apiBaseUrl = environment.apiBaseUrl;
  showImageSelector = signal<boolean>(false);
  selectedImage = signal<string | null>(null);

  displayImageSelector() {
    this.showImageSelector.set(true);
  }

  hideImageSelector() {
    this.showImageSelector.set(false);
  }

  uploadFile(file: File, name: string, title: string): Observable<BlogImage> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('fileName', name);
    formData.append('title', title);

    return this.http.post<BlogImage>(`${this.apiBaseUrl}/api/images`, formData);
  }

  getAllImages(id: WritableSignal<string | undefined>) {
    return httpResource<BlogImage[]>(() => {
      id()
      return `${environment.apiBaseUrl}/api/images`;
    })
  }

  selectImage(imageUrl: string) {
    this.selectedImage.set(imageUrl);
    this.hideImageSelector();
  }
}
