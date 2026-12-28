import { Component, inject, signal } from '@angular/core';
import { ImageSelectorService } from '../../services/image-selector-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BlogImage } from '../../models/image.model';

@Component({
  selector: 'app-image-selector',
  imports: [ ReactiveFormsModule],
  templateUrl: './image-selector.html',
  styleUrl: './image-selector.css',
})
export class ImageSelector {
  imageSelectorService = inject(ImageSelectorService);

  id = signal<string | undefined>(undefined);
  showImageSelector = this.imageSelectorService.showImageSelector.asReadonly();
  imagesRef = this.imageSelectorService.getAllImages(this.id);
  isLoading = this.imagesRef.isLoading;
  images = this.imagesRef.value;

  imageSelectorUploadForm = new FormGroup({
    file: new FormControl<File | null | undefined>(null, {
      nonNullable: true,
      validators: [Validators.required]
    }),
    name: new FormControl<string>("", {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)]
    }),
    title: new FormControl<string>("", {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)]
    }),
  });

  hideImageSelector() {
    this.imageSelectorService.hideImageSelector();
  }

  onSubmit() {
    if(this.imageSelectorUploadForm.valid) {
      const formRawValue = this.imageSelectorUploadForm.getRawValue();
      this.imageSelectorService.uploadFile(formRawValue.file!, 
        formRawValue.name, formRawValue.title).subscribe({
          next: (response) => {
            this.id.set(response.id);
            this.imageSelectorUploadForm.reset();
          },
          error: () => {
            console.error("something went wrong");
          }
        });
    }
  }

  onFileSelect(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];
    this.imageSelectorUploadForm.patchValue({
      file: file
    })
  }

  onSelectImage(image: BlogImage) {
    this.imageSelectorService.selectImage(image.url);
  }
}
