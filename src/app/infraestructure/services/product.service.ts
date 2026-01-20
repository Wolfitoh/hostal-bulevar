import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Global } from './global';
import { delay } from 'rxjs/operators';
import { CreateProductDto } from 'src/app/domain/models/dto/create-product.dto';
import { AuthService } from './auth.service';
import { UpdateStockProductDto } from 'src/app/domain/models/dto/update-stock-product.dto';

@Injectable({
    providedIn: 'root'
})
export class ProductService {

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

    getProducts(): Observable<any> {
        return this._http.get(this.url + 'product', { headers: this.headers }).pipe(delay(1000));
    }

    deleteProduct(id: any): Observable<any> {
        return this._http.delete(this.url + 'product/' + id, { headers: this.headers }).pipe(delay(2000));
    }

    updateProduct(dto: CreateProductDto): Observable<any> {
        //let headers = new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded');
        return this._http.patch(this.url + 'product', dto, { headers: this.headers }).pipe(delay(2000));
    }

    changeStock(dto: UpdateStockProductDto): Observable<any> {
        //let headers = new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded');
        return this._http.patch(this.url + 'product/changestock', dto, { headers: this.headers }).pipe(delay(2000));
    }

    saveProduct(object: CreateProductDto): Observable<any> {
        return this._http.post(this.url + 'product', object, { headers: this.headers }).pipe(delay(2000));
    }

}
