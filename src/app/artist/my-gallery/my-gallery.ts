import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { LoginService } from '../../services/login-service';
import { GalleryWithArts } from '../../model/galleryWithArts';
import { Art } from '../../model/art';
import { ArtService } from '../../services/art-service';
import { Gallery } from '../../model/gallery';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-my-gallery',
  imports: [CommonModule,RouterLink],
  templateUrl: './my-gallery.html',
  styleUrl: './my-gallery.scss'
})
export class MyGallery implements OnInit {

  currUserId!:number;
  loginService=inject(LoginService);
  cdr=inject(ChangeDetectorRef);
  myGallery:GalleryWithArts[]=[];
  arts:Art[]=[]
  artService=inject(ArtService); 
  showDeletePopup:boolean=false;
  showAddPopUp:boolean=false;
  selectedGallery!:Gallery;
  toastr=inject(ToastrService)

  ngOnInit(): void {

    this.getUserId();
      
  }

   getUserId()
    {
      this.loginService.getuser().subscribe({
        next : (res) =>
        {
          this.currUserId = res.id;
          this.cdr.detectChanges();
          this.loadArts();
        }
      })
    }


    loadArts()
    {
      this.artService.getArt().subscribe({
        next : (res) =>
        {
          this.arts=res;
          this.cdr.detectChanges();
          this.getGallery();
        }
      })
    }
    getGallery() {
      this.artService.getGalleryByUser(this.currUserId).subscribe({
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
onAddGallery()
{
  
  
}

onDeleteGallery(gal:Gallery)
{
  this.showDeletePopup=true;
  this.selectedGallery=gal;

}

confirmDelete()
{
  const id=this.selectedGallery.galleryId;

  this.artService.deleteGallery(id).subscribe({
    next : (res) => {
      this.toastr.success("Gallery Deleted Successfully","Success");
      this.showDeletePopup=false;
      this.getGallery();
      this.cdr.detectChanges();
      
    }
  })

}

cancelDelete()
{
  this.showDeletePopup=false;

}

onAddArt(gal:Gallery)
{
  this.showAddPopUp=true;

}
}
