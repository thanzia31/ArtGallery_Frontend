import { HttpClient } from '@angular/common/http';
import { Component, OnInit , inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LoginService } from '../../services/login-service';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth-service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  imports: [FormsModule,CommonModule,RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  email: string = '';
  password: string = '';
  router=inject(Router);
  loginService = inject(LoginService);
  authService = inject(AuthService);
  toastr=inject(ToastrService);

  constructor(private http: HttpClient) {}

  onSubmit() {
   

    this.loginService.login(this.email,this.password)
      .subscribe(
        (res: any) => {
          console.log('Login Successful', res);
          this.authService.login();  
          this.toastr.success("Login Successfull","Success")
           this.router.navigate(['/artisthome']);
        },
        (err) => {
          this.toastr.error("Login Failed","Error")
          console.error('Login Failed', err);
          
        }
      );
      
    }
}
