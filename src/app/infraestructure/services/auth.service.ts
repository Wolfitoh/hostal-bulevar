import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Global } from './global';
import { delay } from 'rxjs/operators';
import { LoginDto } from 'src/app/domain/models/dto/login.dto';
import { Router } from '@angular/router';
import { NgxRolesService } from 'ngx-permissions';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    public url: string;

    constructor(
        private _http: HttpClient,
        public router: Router,
        private roleService: NgxRolesService,
    ) {
        this.url = Global.url;
    }

    login(dto: LoginDto): Observable<any> {
        return this._http.post(this.url + 'auth/login', dto).pipe(delay(1000));
    }

    getToken() {
        return localStorage.getItem('access_token');
    }

    get isLoggedIn(): boolean {
        let authToken = localStorage.getItem('access_token');
        if (authToken !== null) {
            this.roleService.flushRoles();
            this.roleService.addRole('' + localStorage.getItem('role'), ['']);
        }
        console.log(authToken)
        return authToken !== null ? true : false;
    }

    doLogout() {
        let removeToken = localStorage.removeItem('access_token');
        if (removeToken == null) {
            this.router.navigate(['']);
        }
    }
}
