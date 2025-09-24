import { ChangeDetectorRef, Component, ElementRef, inject, ViewChild } from '@angular/core';
import { Art } from '../../model/art';
import { ArtService } from '../../services/art-service';
import { LoginService } from '../../services/login-service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { AuthService } from '../../services/auth-service';
import { Category } from '../../model/category';
import { Gallery } from '../../model/gallery';
import { GalleryWithArts } from '../../model/galleryWithArts';
import { filter } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { NgxSpinner, NgxSpinnerModule, NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-artist-home',
  imports: [DatePipe,CommonModule,RouterLink,FormsModule,NgxSpinnerModule],
  templateUrl: './artist-home.html',
  styleUrl: './artist-home.scss'
})
export class ArtistHome {


  allCategories :Category[] = [];
  artService = inject(ArtService);
  cdr=inject(ChangeDetectorRef);
  loginService=inject(LoginService);
  router=inject(Router);
  authService = inject(AuthService);
  spinner=inject(NgxSpinnerService);

  arts: Art[] = []; 
  loading : boolean = true;
  selectedGalleryArts: Art[] = [];
  username:string='';
  selectedCategory: Category[]=[];
  otherArts:Art[]=[];
  searchTerm='';
  filteredOtherArts:Art[]=[];
  favArts:Art[]=[];
  otherRecentArt:Art[]=[];
  userId !: number;
  showArtDropdown:boolean=false;
  filteredMyArts:Art[]=[];
  toastr=inject(ToastrService);
  myArts:Art[]=[];


  ngOnInit() {
  this.getUserId();
  this.getCategory();
  }
  

  getCategory()
  {
     this.artService.getCategory().subscribe({
      next : (res:Category[]) =>
      {
        this.allCategories = res;
        this.cdr.detectChanges();
        console.log("category in getCat()" ,this.allCategories);
        //this.getCategoryArt();
      }
    })
  }


  loadArts() {
  this.loading = true;
  this.spinner.show();
  this.artService.getArt().subscribe({
    next: (data) => {
      this.arts = data;
      this.loading = false;
      console.log("Art FEtched" , this.arts);
      this.spinner.hide();
      this.getGallery();
        this.cdr.detectChanges(); 
      
    },
    error: (err) => {
      console.error(err);
      this.loading = false;
      this.spinner.hide()
       this.cdr.detectChanges(); 
    }
  });
  this.artService.getOtherArt(this.userId).subscribe({
    next :(res) =>
    {
      this.otherArts=res;
      this.filteredOtherArts=res;
       this.spinner.hide();
      console.log("Other arts fetched",res)
      this.cdr.detectChanges();
    },
    error : (err) =>
    {
      console.log("Error while fetching");
    }
  })

  this.artService.getOtherRecentArt(this.userId).subscribe({
    next:(res) => {
      this.otherRecentArt=res;
      this.cdr.detectChanges();
    }
  })

  this.artService.getMyArt(this.userId).subscribe({
    next : (res) => {
      this.myArts=res;
      this.cdr.detectChanges();

    }
  })
}

toggleCategory(c:Category)
{
  var exists = this.selectedCategory.find(cat => c.categoryId == cat.categoryId);

  if(exists)
  {
    this.selectedCategory = this.selectedCategory.filter(cat => c.categoryId !==cat.categoryId );
  }
  else
  {
    this.selectedCategory.push(c);
  }

  this.filteredArts();
}


isCategorySelected(cat: Category)
{
  this.selectedCategory.some(c => c.categoryId == cat.categoryId)
}

removeCategory(c:Category)
{
  this.selectedCategory=this.selectedCategory.filter(cat => cat.categoryId != c.categoryId);
  this.filteredArts()
}
filteredArts()
{
  let filter=[...this.otherArts]

  if(this.selectedCategory.length > 0)
  {
    const selectIds= this.selectedCategory.map(c=>c.categoryId);
    filter=filter.filter(a=> selectIds.includes(a.categoryId));
  }
  if(this.searchTerm.trim())
    {
      filter=filter.filter(a=> a.title.toLowerCase().includes(this.searchTerm.toLowerCase()))
    }

  this.filteredOtherArts=filter;
}
  logout()
  {
    this.loginService.logout().subscribe({
      next : (res) =>
      {
        console.log("Logged out successfully" , res)
     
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

    getUserId()
    {
      this.loginService.getuser().subscribe({
        next : (res) =>
        {
          this.userId = res.id;
          this.loadArts();
          this.getFavArt();
          console.log("userid resss" , res)
          console.log("userid" , this.userId)
          this.cdr.detectChanges();
        }
      })
    }



//Gallery

  myGallery:GalleryWithArts[]=[];


 getGallery() {
  this.artService.getGalleryByUser(this.userId).subscribe({
    next: (res: Gallery[]) => {
      const grouped: { [key: number]: GalleryWithArts } = {};

      res.forEach(item => {
        if (!grouped[item.galleryId]) { 
          grouped[item.galleryId] = {
            galleryId: item.galleryId,
            galleryName: item.galleryName,
            addedAt: item.addedAt ?? new Date(),
            arts: []
          };
        }

        // find the art object by id
        const artObj = this.arts.find(a => a.artId === item.artId);
        if (artObj) {
          grouped[item.galleryId].arts.push(artObj);
        }
      });

      this.myGallery = Object.values(grouped);
      this.cdr.detectChanges();
      console.log("Grouped Galleries with Arts", this.myGallery);
    }
  });
}

 
  // Track the selected gallery
  selectedGallery: any = null;

  

  // ===== Methods =====
  selectGallery(gallery: any) {
    // If the same gallery is clicked again → close it
    if (this.selectedGallery === gallery) {
      this.selectedGallery = null;
    } else {
      this.selectedGallery = gallery;
    }
  }
selectedArt!:Art
selectedGalleryId!:number;
  addArtToGallery(galleryId:number)
  {
    this.selectedGalleryId=galleryId;
    this.showArtDropdown = true;
    console.log("gallery Id in add art to gallery",galleryId);
    var thisGalleryArt:number[]=[]
    this.artService.getMyArt(this.userId).subscribe({
      next : (res)=>
      {
        this.filteredMyArts=res;
        this.cdr.detectChanges();

        this.artService.getArtByGallery(galleryId).subscribe({
          next : (res) => {
            console.log(res)
            thisGalleryArt = res.map((i:any) => i.artId);
            this.cdr.detectChanges();
             this.filteredMyArts = this.filteredMyArts.filter(a => !thisGalleryArt.includes(a.artId as number));
         console.log("filtered my arts",this.filteredMyArts)
          }
        })
        
      }
    })
  }

  confirmAddToGallery(art: Art) {
  this.artService.getGallery().subscribe({
    next: (galleries) => {
     
      const gallerySelect = galleries.find(
        (g: any) => g.galleryId === this.selectedGalleryId
      );

     
      const data = {
        galleryId: this.selectedGalleryId,
        artId: art.artId,
        galleryName: gallerySelect ? gallerySelect.galleryName : ''
      };

      console.log("Payload to send:", data);

     
      this.artService.addArtToGallery(data).subscribe({
        next: (res) => {
          console.log("Art added successfully:", res);
          this.toastr.success("Art Added Successfully","Success")
          this.getGallery();
            this.showArtDropdown = false;
            this.cdr.detectChanges();
        },
        error: (err) => {
          console.error("Error adding art:", err);
        }
      });

      
    }
  });
}

  
  

 
 scroll(container: HTMLDivElement, direction: 'left' | 'right') {
  container.scrollBy({
    left: direction === 'left' ? -300 : 300,
    behavior: 'smooth'
  });
}


  getFavArt()
  {
    this.artService.getFavArt(this.userId).subscribe({
      next : (res)=>
      {
        this.favArts=res;
        this.cdr.detectChanges();
        console.log("Favourite art",this.favArts);
      },
      error : (err) => {
        console.log("Error fetching favourite art");
      }
    })
  }


}
