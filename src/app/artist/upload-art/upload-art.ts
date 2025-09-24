import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ArtService } from '../../services/art-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Category } from '../../model/category';
import { Router, RouterLink } from '@angular/router';
import { LoginService } from '../../services/login-service';
import { ToastrService } from 'ngx-toastr';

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
        }
      });
      
      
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

    this.artService.addArt(this.art).subscribe({
      next: (res) => {
        console.log("Art added successfully:", res);
       this.toastr.success("Art Uploaded Successfully","Success");
        this.router.navigate(["/artisthome"])
      },
      error: (err) => {
        console.log(this.art)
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
