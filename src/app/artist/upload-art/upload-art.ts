import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ArtService } from '../../services/art-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Category } from '../../model/category';
import { Router, RouterLink } from '@angular/router';
import { LoginService } from '../../services/login-service';
import { ToastrService } from 'ngx-toastr';
import { Gallery } from '../../model/gallery';
import { Art } from '../../model/art';

@Component({
  selector: 'app-upload-art',
  imports: [FormsModule, CommonModule,RouterLink],
  templateUrl: './upload-art.html',
  styleUrl: './upload-art.scss'
})
export class UploadArt implements OnInit {
  http = inject(HttpClient);
  artService = inject(ArtService);
  loginService=inject(LoginService);
  categories: Category[] = [];
  router=inject(Router);
  cdr=inject(ChangeDetectorRef);
  currUser!:number;
  toastr=inject(ToastrService);
  myGallery:Gallery[]=[];

  art = {
    artistId: this.currUser,
    title: '',
    description: '',
    categoryId: 0,
    mode: 'public',
    image: ''
  };

  ngOnInit(): void {
      this.getCategory();
      this.loginService.getuser().subscribe({
        next : (res) =>
        {
          this.currUser=res.id;
          console.log("current user " + this.currUser);
          this.art.artistId=this.currUser;
          this.getMyGallery();
        }
      });

      
      
  }

  getMyGallery()
  {
    this.artService.getGalleryByUser(this.currUser).subscribe({
      next : (res) => {
         const seen = new Set();
      this.myGallery = res.filter((g: any) => {
        if (seen.has(g.galleryId)) return false;
        seen.add(g.galleryId);
        return true;
      });

      this.cdr.detectChanges();
      }
    })
  }
selectedGalleries : Gallery[]=[];
 onGallerySelect(event: any, gallery: Gallery) {
  if (event.target.checked) {
    if (!this.selectedGalleries.some(g => g.galleryId === gallery.galleryId)) {
      this.selectedGalleries.push(gallery);
    }
  } else {
    this.selectedGalleries = this.selectedGalleries.filter(g => g.galleryId !== gallery.galleryId);
  }

  console.log(this.selectedGalleries)
}


  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      const reader = new FileReader();

      reader.onload = () => {
        // Convert to Base64
        let base64 = (reader.result as string).split(',')[1];

        // Ensure Base64 padding
        while (base64.length % 4 !== 0) {
          base64 += '=';
        }

        this.art.image = base64;
        
        console.log("Base64 length:", base64.length);
        console.log("Base64 preview:", base64.substring(0, 50) + "...");
      };

      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    if (!this.art.title || !this.art.categoryId || !this.art.image) {
      alert("Title, CategoryId and Image are required!");
      return;
    }
const artPayload: Art = {
  ...this.art,
  artistId: +this.currUser,
  categoryId: +this.art.categoryId,
  galleryIds: this.selectedGalleries.map(g => ({
  galleryId: g.galleryId,
  galleryName: g.galleryName
  
}))

};

    this.artService.addArt(artPayload).subscribe({
      next: (res) => {
        console.log("Art added successfully:", res);
       this.toastr.success("Art Uploaded Successfully","Success");
        this.router.navigate(["/artisthome"])
      },
      error: (err) => {
        console.log(artPayload)
        console.error("Error occurred:", err);
        
       this.toastr.error("Error Uplaoding Art.Try Again","Error");
      }
    });
  
  }

  getCategory()
{
this.artService.getCategory().subscribe({
      next : (res) =>
      {
        console.log("Categories")
        console.log(res);
         const allTitles = res.map((a: any) => a.categoryName);
         this.cdr.detectChanges();
         this.categories=res;
    console.log("All Titles:", allTitles);
      },
      error : (err) =>
      {
        console.log(err);
      }
    })
}
}
