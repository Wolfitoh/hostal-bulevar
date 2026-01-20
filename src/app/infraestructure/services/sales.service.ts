import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Global } from './global';
import { delay } from 'rxjs/operators';
import { CreateSaleDto } from 'src/app/domain/models/dto/create-sale.dto';
import { UpdateSaleDto } from 'src/app/domain/models/dto/update-sale.dto';
import { AuthService } from './auth.service';

@Injectable({
    providedIn: 'root'
})
export class SaleService {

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

    getSales(): Observable<any> {
        return this._http.get(this.url + 'sale', { headers: this.headers }).pipe(delay(1000));
    }

    deleteSale(id: any): Observable<any> {
        return this._http.delete(this.url + 'sale/' + id, { headers: this.headers }).pipe(delay(2000));
    }

    updateSale(dto: UpdateSaleDto): Observable<any> {
        //let headers = new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded');
        return this._http.patch(this.url + 'sale', dto, { headers: this.headers }).pipe(delay(2000));
    }

    saveSale(object: CreateSaleDto): Observable<any> {
        return this._http.post(this.url + 'sale', object, { headers: this.headers }).pipe(delay(2000));
    }

}
