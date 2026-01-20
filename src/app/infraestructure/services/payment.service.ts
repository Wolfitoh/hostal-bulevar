import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Global } from './global';
import { delay } from 'rxjs/operators';
import { CreateStayDto } from 'src/app/domain/models/dto/create-stay-dto';
import { AuthService } from './auth.service';

@Injectable({
    providedIn: 'root'
})
export class PaymentService {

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

    getTypesPayment(): Observable<any> {
        return this._http.get(this.url + 'payment/types', { headers: this.headers }).pipe(delay(1000));
    }

}
