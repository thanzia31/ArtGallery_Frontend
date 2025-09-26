import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Art } from '../model/art';
import { Gallery } from '../model/gallery';

@Injectable({
  providedIn: 'root'
})
export class ArtService {

  private apiUrl = "http://localhost:5216"
  http = inject(HttpClient);

  getArt():Observable<any>
  {
    return this.http.get(`${this.apiUrl}/getArts`,{withCredentials : true});
  }

  addArt(art:Art):Observable<any>
  {
    return this.http.post(`${this.apiUrl}/addArt`,art,{withCredentials:true,headers: { 'Content-Type': 'application/json' }});
  }

  getCategory():Observable<any>
  {
    return this.http.get(`${this.apiUrl}/getCategory`,{withCredentials:true});
  }

  reported(ArtId:Number | undefined):Observable<any>
  {
    return this.http.post(`${this.apiUrl}/report`,ArtId ,{withCredentials : true});
  }

  getArtByCategory(CategoryId : Number) : Observable<any>
  {
    return this.http.get(`${this.apiUrl}/category/${CategoryId}`,{withCredentials : true});
  }

  getGallery():Observable<any>
  {
    return this.http.get(`${this.apiUrl}/getGallery`,{withCredentials : true});
  }

  getGalleryByUser(userId : number):Observable<any>
  {
    return this.http.get(`${this.apiUrl}/galleryByUser?userId=${userId}`,{withCredentials:true});
  }

  getArtByGallery(galleryId : Number):Observable<any>
  {
    return this.http.get(`${this.apiUrl}/gallery/${galleryId}`,{withCredentials : true});
  }

  getOtherGallery(userId : number):Observable<any>
  {
     return this.http.get(`${this.apiUrl}/otherGallery?userId=${userId}`,{withCredentials : true});
  }

  getOtherArt(userId : number):Observable<any>
  {
    return this.http.get(`${this.apiUrl}/otherArt?userId=${userId}`,{withCredentials : true})
  }
  getMyArt(userId : number):Observable<any>
  {
    return this.http.get(`${this.apiUrl}/myArts?userId=${userId}`,{withCredentials : true})
  }

  getFavArt(userId : number):Observable<any>
  {
    return this.http.get(`${this.apiUrl}/getFavById?userId=${userId}`,{withCredentials:true});
  }

  like(userId : number,artId:number):Observable<any>
  {
    return this.http.post(`${this.apiUrl}/like?userId=${userId}&artId=${artId}`,{artId,userId},{withCredentials:true});
  }

  dislike(userId:number,artId:number):Observable<any>
  {
    return this.http.delete(`${this.apiUrl}/dislike?userId=${userId}&artId=${artId}`,{withCredentials:true});
  }

  getArtById(artId:number):Observable<any>
  {
     return this.http.get(`${this.apiUrl}/getArtById/${artId}`,{withCredentials:true});
  }
  getUserById(userId:number):Observable<any>
  {
     return this.http.get(`${this.apiUrl}/getUserById?userId=${userId}`,{withCredentials:true});
  }

  getOtherRecentArt(userId : number):Observable<any>
  {
    return this.http.get(`${this.apiUrl}/otherRecentArt?userId=${userId}`,{withCredentials:true});
  }

  checkLiked(userId : number,artId : number):Observable<boolean>
  {
    return this.http.get<boolean>(`${this.apiUrl}/checkLiked?userId=${userId}&artId=${artId}`,{withCredentials:true});
  }

  likeCount(artId : number):Observable<number>
  {
    return this.http.get<number>(`${this.apiUrl}/likeCount?artId=${artId}`,{withCredentials : true});
  }

  deleteArt(artId : number):Observable<any>
  {
    return this.http.delete(`${this.apiUrl}/deleteArt/${artId}`,{withCredentials:true});
  }
  

  addArtToGallery(gallery:Gallery):Observable<any>
  {
    return this.http.post(`${this.apiUrl}/addArtToGallery`,gallery,{withCredentials:true});
  }

  createGallery(galleryName:string,artId:number[]):Observable<any>
  {
    return this.http.post(`${this.apiUrl}/createGallery`,{galleryName:galleryName,artIds:artId},{withCredentials:true})
  }

  deleteArtFromGallery(artId:number,galleryId:number):Observable<any>
  {
    return this.http.delete(`${this.apiUrl}/deleteArtFromGallery?ArtId=${artId}&GalleryId=${galleryId}`,{withCredentials:true})
  }

  deleteGallery(galId:number):Observable<any>
  {
    return this.http.delete(`${this.apiUrl}/deleteGallery/${galId}`,{withCredentials:true});
  }

  addViews(artId:number):Observable<any>
  {
    return this.http.post(`${this.apiUrl}/addviews`,artId,{withCredentials:true});
  }

  getGalleryById(galId:number):Observable<any>
  {
    return this.http.get(`${this.apiUrl}/getGalleryById/${galId}`,{withCredentials:true})
  }

  addMultiArtToGallery(gal:any):Observable<any>
  {
    return this.http.post(`${this.apiUrl}/addMultiArtToGallery`,gal,{withCredentials:true})
  }
 
}
