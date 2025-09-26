import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ArtService } from '../../services/art-service';
import { ToastrService } from 'ngx-toastr';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Art } from '../../model/art';
import { LoginService } from '../../services/login-service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-create-gallery',
  imports: [ReactiveFormsModule,CommonModule,RouterLink],
  templateUrl: './create-gallery.html',
  styleUrl: './create-gallery.scss'
})
export class CreateGallery implements OnInit {

  galleryForm!: FormGroup;
  userArts: Art[] = [];
  isLoading = false;
  artService=inject(ArtService);
  toastr = inject(ToastrService);
  http=inject(HttpClient);
  fb=inject(FormBuilder);
  currUserId!:number;
  loginService=inject(LoginService);
  cdr=inject(ChangeDetectorRef);
  router=inject(Router);
  route = inject(ActivatedRoute);

  galleryId?:number;
  redirectMode!:boolean;





  constructor() {}

  ngOnInit(): void {
    this.galleryForm = this.fb.group({
      galleryName: ['', Validators.required],
      artIds: [[], Validators.required]
    });
     this.galleryId=Number(this.route.snapshot.paramMap.get('galId'));
      this.redirectMode=!!this.galleryId;
      this.loginService.getuser().subscribe({
        next : (res) =>
        {
          this.currUserId = res.id;
      if (this.redirectMode) {
    this.loadExistingGallery(this.galleryId!);  
      }
      else{
    this.fetchUserArts();
      }
          console.log("userid resss" , res)
        
          this.cdr.detectChanges();
        }
      })

     

      console.log(this.redirectMode)
      
  }

  fetchUserArts(): void {
    
    this.isLoading = true;

    this.artService.getMyArt(this.currUserId)
      .subscribe({
        next: (arts) => {
          this.userArts = arts;
          this.cdr.detectChanges();
          console.log(this.userArts)
          this.isLoading = false;
        },
        error: (err) => {
          this.toastr.error('Failed to load your arts');
          this.isLoading = false;
        }
      });
  }

  loadExistingGallery(galleryId: number): void {
    this.isLoading = true;

    this.artService.getGalleryById(galleryId).subscribe({
      next: (gal) => {
        console.log("Response obj",gal[0].galleryName)
        // autofill and disable gallery name
        this.galleryForm.patchValue({ galleryName: gal[0].galleryName });
        console.log("Gallery form name", this.galleryForm.get('galleryName')?.value);
        this.galleryForm.get('galleryName')?.disable();

        // fetch all user arts
        this.artService.getMyArt(this.currUserId).subscribe({
          next: (allArts) => {
            // fetch gallery arts
            this.artService.getArtByGallery(galleryId).subscribe({
              next: (galleryArts) => {
                const galleryArtIds = galleryArts.map((a: Art) => a.artId);

                // keep only arts NOT in this gallery
                this.userArts = allArts.filter(
                  (art: Art) => !galleryArtIds.includes(art.artId)
                );

                this.isLoading = false;
                this.cdr.detectChanges();
              },
              error: () => {
                this.toastr.error('Failed to load gallery arts');
                this.isLoading = false;
              }
            });
          },
          error: () => {
            this.toastr.error('Failed to load user arts');
            this.isLoading = false;
          }
        });
      },
      error: () => {
        this.toastr.error('Failed to load gallery details');
        this.isLoading = false;
      }
    });
  }

toggleArtSelection(artId: number): void {
  const selected: number[] = this.galleryForm.get('artIds')?.value || [];
  if (selected.includes(artId)) {
    this.galleryForm.patchValue({
      artIds: selected.filter(id => id !== artId)
    });
  } else {
    this.galleryForm.patchValue({
      artIds: [...selected, artId]
    });
  }
}
isSelected(artId: number): boolean {
  const selected: number[] = this.galleryForm.get('artIds')?.value ?? [];
  return selected.includes(artId);
}

 onSubmit(): void {
    if (this.galleryForm.invalid) {
      this.toastr.warning('Please fill all fields');
      return;
    }

    const { galleryName, artIds } = this.galleryForm.getRawValue(); 
    console.log("galleryName",galleryName);

    this.isLoading = true;

    if (this.redirectMode) {
        const payload = {
      galleryId: this.galleryId!,
      artIds: artIds,
      galleryName:this.galleryForm.get('galleryName')?.value
    };

    console.log("Data sent",payload)
      this.artService.addMultiArtToGallery(payload).subscribe({
        next: (res: any) => {
          this.toastr.success(res.message || 'Art added to gallery!');
          this.isLoading = false;
          this.router.navigate(['/my-gallery']);
        },
        error: () => {
          this.toastr.error('Error adding art to gallery');
          this.isLoading = false;
        }
      });
    } else {
     
      this.artService.createGallery(galleryName, artIds).subscribe({
        next: (res: any) => {
          this.toastr.success(res.message || 'Gallery created!');
          this.galleryForm.reset();
          this.isLoading = false;
          this.router.navigate(['/my-gallery']);
        },
        error: () => {
          this.toastr.error('Error creating gallery');
          this.isLoading = false;
        }
      });
    }
  }
}
