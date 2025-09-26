import { ChangeDetectorRef, Component,inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArtService } from '../../services/art-service';
import { Art } from '../../model/art';
import { CommonModule, DatePipe } from '@angular/common';
import { GalleryWithArts } from '../../model/galleryWithArts';
import { Gallery } from '../../model/gallery';

@Component({
  selector: 'app-home',
  imports: [DatePipe,CommonModule,RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit {

  artService = inject(ArtService);
  cdr=inject(ChangeDetectorRef);

  arts: Art[] = []; 
  selectedArts: Art[] = [];
  loading : boolean = true;
  categoriesMap: { [key: number]: string } = {}; 


  loadArts() {
  this.loading = true;
  this.artService.getArt().subscribe({
    next: (data) => {
      this.arts = data;
      this.loading = false;
      console.log("Art FEtched" , this.arts);
        this.cdr.detectChanges(); 
      
    },
    error: (err) => {
      console.error(err);
      this.loading = false;
       this.cdr.detectChanges(); 
    }
  });
  console.log(this.arts.length)
}

 carouselSlides = [
    { image: 'assets/carosal8.png', title: 'Discover Stunning Art', text: 'Join the community and share your creativity.' },
    { image: 'assets/carosal2.jpg', title: 'Explore Unique Galleries', text: 'Find artwork that inspires you and connect with artists worldwide.' },
    { image: 'assets/carosal6.jpg', title: 'Upload Your Masterpieces', text: 'Showcase your artwork to a global audience instantly.' },
    { image: 'assets/carosal9.png', title: 'Engage with Artists', text: 'Like, and support fellow creators in the community.' },
   ];

  currentSlide = 0;
  autoSlideInterval: any;

  ngOnInit() {
    this.startAutoSlide();
    this.getGallery();
  }

  ngOnDestroy() {
    this.stopAutoSlide();
  }

  startAutoSlide() {
    this.autoSlideInterval = setInterval(() => {
      this.nextSlide();
    }, 4000);
  }

  stopAutoSlide() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.carouselSlides.length;
    this.cdr.detectChanges();
  }

  prevSlide() {
    this.currentSlide =
      (this.currentSlide - 1 + this.carouselSlides.length) % this.carouselSlides.length;
      this.cdr.detectChanges();
  }

  goToSlide(index: number) {
    this.currentSlide = index;
    this.cdr.detectChanges();
  }


  
    myGallery:GalleryWithArts[]=[];
  
  
   getGallery() {
    this.artService.getGallery().subscribe({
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

}
