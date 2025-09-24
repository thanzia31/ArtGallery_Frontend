import { Art } from "./art";

export interface GalleryWithArts {
  galleryId: number;
  galleryName: string;
  addedAt: Date;
  arts: Art[];
}