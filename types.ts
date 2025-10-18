
export enum AppMode {
  Generate = 'GENERATE',
  Edit = 'EDIT',
}

export interface GalleryImage {
  id: string;
  src: string;
  prompt: string;
}

export interface UploadedImage {
    data: string;
    mimeType: string;
}
