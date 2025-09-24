import { ChangeDetectorRef, Component, inject } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LoginService } from '../../services/login-service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-set-password',
  imports: [FormsModule,CommonModule],
  templateUrl: './set-password.html',
  styleUrl: './set-password.scss'
})
export class SetPassword {

  password : string ="";
  password1 : string = "";
  loginService = inject(LoginService);
  expiryFlag : boolean = false;
  route = inject(ActivatedRoute);
  router = inject(Router);
  cdr=inject(ChangeDetectorRef);
   toastr=inject(ToastrService);

  setPass()
  {
    const token = this.route.snapshot.paramMap.get('token');
    console.log(token);
    const pass = {
      token: token,
      password : this.password
    }
    if(this.password == this.password1)
    {
      console.log("Password Matches");
      this.loginService.setpassword(pass).subscribe({
        next:(res) =>
        {
          this.toastr.success("Account Created Successfully.Login here","Success")
          console.log("Password set successfully");

          this.router.navigate(["/login"]);
        },
        error : (err) =>
        {
          console.log("Error occured while setting password");
          console.log(err.error);
          if(err.status == 400)
          {
            this.expiryFlag=true;
               this.cdr.detectChanges(); 
            console.log(this.expiryFlag)
          }
        }
      })

    }
    else{
      console.log("Enter Same Password in both fields");
    }
  }

}
