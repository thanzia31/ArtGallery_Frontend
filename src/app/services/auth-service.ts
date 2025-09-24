import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { LoginService } from './login-service';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  loginService=inject(LoginService);
  
  private loggedIn$= new BehaviorSubject<boolean>(false);

isLoggedIn()
{
  return this.loggedIn$.asObservable()
}

login()
{
  this.loggedIn$.next(true);
}

logout()
{
  this.loggedIn$.next(false);
}

  
private apiUrl = "http://localhost:5216"
  http = inject(HttpClient);

  checkLogin():Observable<any>
  {
    return this.http.get(`${this.apiUrl}/checkLogin`,{withCredentials : true});
  }

}
