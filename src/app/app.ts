import { ChangeDetectorRef, Component, inject, OnInit, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth-service';
import { setThrowInvalidWriteToSignalError } from '@angular/core/primitives/signals';
import { CommonModule } from '@angular/common';
import { LoginService } from './services/login-service';
import { filter } from 'rxjs';


@Component({
  selector: 'app-root',
  standalone : true,
  imports: [RouterOutlet,RouterLink,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('ArtGallery_frontend');
  menuOpen = false;
  currentRole :'Artist' | 'Admin' | null= null;
  authService=inject(AuthService);
  loginService = inject(LoginService);
  router=inject(Router);
  username='';
  cdr=inject(ChangeDetectorRef);
  isLoggedIn=false;

   shouldHideNavbar(): boolean {
    const hiddenRoutes = ['/login', '/register']; // Add your routes here
    return hiddenRoutes.includes(this.router.url);
  }

 
  ngOnInit(): void {
    
   
   this.authService.isLoggedIn().subscribe(val => {
      this.isLoggedIn = val;
      this.cdr.detectChanges();
    });

    this.authService.checkLogin().subscribe(res => {
      console.log("ckeck log resss" , res);
      this.isLoggedIn = res.loggedIn;
      this.cdr.detectChanges()
    });
  this.getUserName();
     
  }
  getUserName()
  {
    this.loginService.getuser().subscribe({
      next : (res) => 
      {
        this.username=res.username;
        this.cdr.detectChanges();
        console.log("username" ,this.username)
      }
    })

  }
   logout()
  {
    this.loginService.logout().subscribe({
      next : () =>
      {
        console.log("Logged out successfully")
        this.authService.logout();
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
  
  
}
