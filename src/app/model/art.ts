import { Gallery } from "./gallery";

export interface Art {
  artistId: number;
  title: string;
  description: string;
  categoryId: number;
  mode: string;
  image: string; 
  artId?: number;
  views?: number;
  createdAt?: string;
  reported?: boolean;
  galleryIds?:Gallery[];
}
