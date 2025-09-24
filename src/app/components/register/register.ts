import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Router, RouterLink } from '@angular/router';
import { LoginService } from '../../services/login-service';

@Component({
  selector: 'app-register',
  standalone : true,
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {

  loginService = inject(LoginService)
  router=inject(Router);
  cdr=inject(ChangeDetectorRef);

  firstName : string ="";
  lastName : string ="";
  email : string = "";
  emailSent : boolean = false;
  
  
  sendEmail()
  {
    const user = 
  {
    firstName : this.firstName,
    lastName : this.lastName,
    email : this.email,
    RoleId : 1
    
  }

  this.loginService.register(user).subscribe({
    next : (res) =>
    {
       console.log("Email Sent");
    console.log(this.firstName);
    console.log(res.passwordSetLink);
    this.emailSent = true;
    this.cdr.detectChanges();
    console.log(this.emailSent);
    //this.router.navigate(['/setpass'])
    //window.location.href = res.passwordSetLink;
    },
    error : (err) =>
    {
      console.log("Error sending email"+err.error?.message);
    }
  })
    console.log("Email Sent");
    console.log(this.email);
  }

}
