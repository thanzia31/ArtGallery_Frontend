import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ArtService } from '../../services/art-service';
import { ToastrService } from 'ngx-toastr';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Art } from '../../model/art';
import { LoginService } from '../../services/login-service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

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


  constructor() {}

  ngOnInit(): void {
    this.galleryForm = this.fb.group({
      galleryName: ['', Validators.required],
      artId: ['', Validators.required]
    });
    
      this.loginService.getuser().subscribe({
        next : (res) =>
        {
          this.currUserId = res.id;
          this.fetchUserArts();
          console.log("userid resss" , res)
        
          this.cdr.detectChanges();
        }
      })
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

  onSubmit(): void {
    if (this.galleryForm.invalid) {
      this.toastr.warning('Please fill all fields');
      return;
    }

    const { galleryName, artId } = this.galleryForm.value;
    this.isLoading = true;

    this.artService.createGallery(galleryName, artId).subscribe({
      next: (res: any) => {
        this.toastr.success(res.message || 'Gallery created!');
        this.galleryForm.reset();
        this.isLoading = false;
      },
      error: (err) => {
        this.toastr.error('Error creating gallery');
        this.isLoading = false;
      }
    });
  }

}
