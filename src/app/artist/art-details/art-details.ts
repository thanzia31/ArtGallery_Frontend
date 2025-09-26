import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ArtService } from '../../services/art-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Art } from '../../model/art';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoginService } from '../../services/login-service';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-art-details',
  imports: [DatePipe,FormsModule,CommonModule,RouterLink],
  templateUrl: './art-details.html',
  styleUrl: './art-details.scss'
})
export class ArtDetails implements OnInit {

  artService = inject(ArtService);
  isLoading=true;
  GalleryId !: Number | null;
  route=inject(ActivatedRoute);
  cdr=inject(ChangeDetectorRef);
  loginService=inject(LoginService);
  authService = inject(AuthService);
  router=inject(Router);
  arts:any;
   selectedArts: Art[] = [];
  categoriesMap: { [key: number]: string } = {}; 
  likeCount!:number;

  ngOnInit(): void {
      const type=this.route.snapshot.paramMap.get('type');
      const id = this.route.snapshot.paramMap.get('id');
      this.GalleryId=Number(id);
    this.artService.getArtByGallery(this.GalleryId).subscribe({
  next: (res) => {
    this.arts = res.map((art: Art) => ({
      ...art,
      likeCount: 0 
    }));

    // fetch like count for each art
    this.arts.forEach((art:any) => {
      this.artService.likeCount(art.artId!).subscribe({
        next: (count) => {
          art.likeCount = count;
          this.cdr.detectChanges();
        }
      });
    });

    this.isLoading = false;
    this.cdr.detectChanges();
  }
});

    this.getCategory();
  }



  getCategory()
{
this.artService.getCategory().subscribe({
      next : (res) =>
      {
        console.log("Categories")
        console.log(res);
         const allTitles = res.map((a: any) => a.categoryName);
         this.categoriesMap = res.reduce((map: any, cat: any) => {
        map[cat.categoryId] = cat.categoryName;
        return map;
      }, {});
      console.log(this.categoriesMap)

    console.log("All Titles:", allTitles);
      },
      error : (err) =>
      {
        console.log(err);
      }
    })
}

toggleDetails(art: Art) {
    const index = this.selectedArts.indexOf(art);
    if (index > -1) {
      // if already selected, remove it
      this.selectedArts.splice(index, 1);
    } else {
      // otherwise add it
      this.selectedArts.push(art);
    }
  }

  
  logout()
  {
    this.loginService.logout().subscribe({
      next : () =>
      {
        console.log("Logged out successfully")
        // this.authService.setRole(null);
        this.router.navigate([""])
      },
      error : (err) =>
      {
        if(err.status == 401)
        {
          console.log("Session Timeout");
           this.router.navigate([""])
        }
        else{
          console.log("Error logging out");
          console.log(err)
        }
      }});
    }
  

    reported(ArtId : Number| undefined)
    {
      console.log(ArtId);
      this.artService.reported(ArtId).subscribe({
        next : (res) =>{
          console.log("Art Reported")
        }
      })
    }

}
