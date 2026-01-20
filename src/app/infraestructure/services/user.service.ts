import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Global } from './global';
import { delay } from 'rxjs/operators';
import { CreateUserDto } from 'src/app/domain/models/dto/create-user.dto';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  public url: string;
  public headers: HttpHeaders;

  constructor(
    private _http: HttpClient,
    private authService: AuthService,
  ) {
    this.url = Global.url;
    this.headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.authService.getToken}`
    })
  }

  getUsers(): Observable<any> {

    return this._http.get(this.url + 'user', { headers: this.headers }).pipe(delay(1000));
  }

  deleteUser(id: any): Observable<any> {
    return this._http.delete(this.url + 'user/' + id, { headers: this.headers }).pipe(delay(2000));
  }

  updateUser(dto: CreateUserDto): Observable<any> {
    //let headers = new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded');
    return this._http.patch(this.url + 'user', dto, { headers: this.headers }).pipe(delay(2000));
  }

  saveUser(object: CreateUserDto): Observable<any> {
    return this._http.post(this.url + 'user', object, { headers: this.headers }).pipe(delay(2000));
  }

}
