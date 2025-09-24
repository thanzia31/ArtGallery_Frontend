import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { LoginService } from '../../services/login-service';
import { ArtService } from '../../services/art-service';
import { User } from '../../model/user';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [DatePipe,FormsModule,CommonModule,RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile implements OnInit {
  loginService=inject(LoginService);
  artService = inject(ArtService);
  currUserId!:number;
  cdr=inject(ChangeDetectorRef);
  user!:User;

  ngOnInit(): void {
      this.loginService.getuser().subscribe({
        next : (res) => {
          this.currUserId=res.id;
          this.getUserDetails();
          this.cdr.detectChanges();
        }
      });
  }

  getUserDetails()
  {
    this.artService.getUserById(this.currUserId).subscribe({
      next : (res) => {
        this.user=res;
        this.cdr.detectChanges();

      }
    })
  }

}
