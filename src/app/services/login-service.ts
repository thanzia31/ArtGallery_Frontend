import { HttpClient } from '@angular/common/http';
import { Injectable,inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  http = inject(HttpClient);
  private apiUrl = 'http://localhost:5216';

  login(email:string,password :string):Observable<any>
  {
    return this.http.post(`${this.apiUrl}/login`,{email, password},{withCredentials:true,observe: 'response',responseType: 'text'})
  }
  
  logout():Observable<any>
  {
    return this.http.post(`${this.apiUrl}/logout`,{},{withCredentials:true})
  }

  register(user : any):Observable<any>
  {
    return this.http.post(`${this.apiUrl}/register`,user)
  }

 setpassword(password: any): Observable<{ message: string }> {
  return this.http.post<{ message: string }>(`${this.apiUrl}/set-password`, password);
}
getuser() : Observable<any>{
  return this.http.get(`${this.apiUrl}/me`,{withCredentials:true});
}
getAllUsers():Observable<any>
{
  return this.http.get(`${this.apiUrl}/getUsers`,{withCredentials : true})
}
}
