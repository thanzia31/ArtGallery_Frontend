import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Art } from '../../model/art';
import { ArtService } from '../../services/art-service';
import { LoginService } from '../../services/login-service';
import { CommonModule, DatePipe } from '@angular/common';
import { Category } from '../../model/category';
import { RouterLink } from '@angular/router';
import { Gallery } from '../../model/gallery';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-my-arts',
  imports: [DatePipe,CommonModule,RouterLink,FormsModule],
  templateUrl: './my-arts.html',
  styleUrl: './my-arts.scss'
})
export class MyArts implements OnInit {

  myArts:Art[]=[]
  artService=inject(ArtService)
  loginService = inject(LoginService)
  cdr=inject(ChangeDetectorRef)
  currUserId!:number;
  category:Category[]=[];
  allGalleries:Gallery[]=[];
  availableGallery:Gallery[]=[];
  selectedArt!:Art;
  showGalleryDropdown = false;
  selectedGallery!:Gallery;
  toastr=inject(ToastrService);
  searchTerm="";
  filteredMyArts:Art[]=[]

  ngOnInit(): void {
      this.loginService.getuser().subscribe({
        next : (res) => {
          this.currUserId=res.id;
          this.loadArts();
          this.cdr.detectChanges();
        }
      })
      this.getCategory();
      
  }

  loadArts()
  {
    this.artService.getMyArt(this.currUserId).subscribe({
      next:(res)=>
      {
        this.myArts=res;
        this.filteredMyArts=res;
        this.cdr.detectChanges();
        console.log(this.myArts);
      }
    })
  }

 
filteredArts()
{
  let filter=[...this.myArts]

  if(this.searchTerm.trim())
    {
      filter=filter.filter(a=> a.title.toLowerCase().includes(this.searchTerm.toLowerCase()))
    }

  this.filteredMyArts=filter;
}
  
  getCategory()
  {
    this.artService.getCategory().subscribe({
      next : (res) =>
      {
        this.category=res;
        console.log(this.category)
        this.cdr.detectChanges();
      }
    })
  }

  getCategoryName(id: number): string {
  const cat = this.category.find(c => c.categoryId === id);
  return cat ? cat.categoryName  : 'Unknown';
}

 

 deleteArt (artId:number | undefined)
 {
   if (!artId) {
    console.warn("ArtId is missing");
    return;
  }
  this.artService.deleteArt(artId).subscribe({
    next : (res)=>
    {

      this.loadArts();
      this.toastr.success("Art Deleted Successfully","Success");
      console.log("Art Deleted Successfully");
    },
    error : (err) =>
    {
      this.toastr.error("Error Deleting Art","Error");
    }
  })

 }
 addToGallery(art: Art) {
    this.selectedArt = art;
    this.showGalleryDropdown = true;
   

    this.artService.getGalleryByUser(this.currUserId).subscribe({
      next: (res) => {
        
        // Remove galleries where this art already exists
      let filtered = res.filter((g:any) => g.artId !== art.artId);

      // Create a Set of gallery names that already contain this art
      const existingGalleryNames = new Set(
        res.filter((g:any) => g.artId === art.artId).map((g:any) => g.galleryName)
      );

      // Keep only unique gallery names and exclude those already containing the art
      const uniqueMap = new Map<string, Gallery>();
      filtered.forEach((g:any) => {
        if (!uniqueMap.has(g.galleryName) && !existingGalleryNames.has(g.galleryName)) {
          uniqueMap.set(g.galleryName, g);
        }
      });

      this.availableGallery = Array.from(uniqueMap.values());
        console.log(this.availableGallery)
        this.cdr.detectChanges();
         
      }
    });
  }

  // Confirm adding art to selected gallery
  confirmAddToGallery(gallery: Gallery) {
    if (!this.selectedArt) return;

    const payload = {
      galleryId: gallery.galleryId,
      artId: this.selectedArt.artId,
      galleryName: gallery.galleryName
    };

    this.artService.addArtToGallery(payload).subscribe({
      next: (res) => {
        alert(res);
        this.showGalleryDropdown = false;
        this.cdr.detectChanges();
        this.toastr.success("Art added to Gallery Successfully","Success");
        // Remove this gallery from available list
        this.availableGallery = this.availableGallery.filter(g => g.galleryId !== gallery.galleryId);
      },
      error: (err) => {
        if (err.status === 409) 
          {
            this.toastr.error("Art already exists","Error");
          } // Already exists
        else {
          this.toastr.error("Error adding art to gallery");
          console.error(err)
        };
      }
    });
  }
 // Popup control for delete
showDeletePopup = false;

// Trigger delete popup
deleteArtPrompt(art: Art) {
  this.selectedArt = art;
  this.showDeletePopup = true;
}

// Confirm delete
confirmDelete() {
  if (this.selectedArt?.artId) {
    this.artService.deleteArt(this.selectedArt.artId).subscribe({
      next: () => {
        this.loadArts(); // reload arts
        this.showDeletePopup = false;
        this.cdr.detectChanges();
        this.toastr.success('Art deleted successfully',"Success"); // you can replace with toaster later
      },
      error: (err) => console.error(err)
    });
  }
}

// Cancel delete
cancelDelete() {
  this.showDeletePopup = false;
  
}

}
