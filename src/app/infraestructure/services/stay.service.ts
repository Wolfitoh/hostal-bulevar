import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Global } from './global';
import { delay } from 'rxjs/operators';
import { CreateRoomDto } from 'src/app/domain/models/dto/create-room.dto';
import { CreateStayDto } from 'src/app/domain/models/dto/create-stay-dto';
import { PayStayDto } from 'src/app/domain/models/dto/pay-stay.dto';
import { Stay } from 'src/app/domain/models/stay';
import { UpdateStayDto } from 'src/app/domain/models/dto/update-stay.dto';
import { AuthService } from './auth.service';

@Injectable({
    providedIn: 'root'
})
export class StayService {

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

    getStays(): Observable<any> {
        return this._http.get(this.url + 'stay', { headers: this.headers }).pipe(delay(1000));
    }

    deleteStay(id: any): Observable<any> {
        return this._http.delete(this.url + 'stay/' + id, { headers: this.headers }).pipe(delay(2000));
    }

    updateStay(dto: UpdateStayDto): Observable<any> {
        //let headers = new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded');
        return this._http.patch(this.url + 'stay', dto, { headers: this.headers }).pipe(delay(2000));
    }

    saveStay(object: CreateStayDto): Observable<any> {
        return this._http.post(this.url + 'stay', object, { headers: this.headers }).pipe(delay(2000));
    }

    payStay(dto: PayStayDto): Observable<any> {
        //let headers = new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded');
        return this._http.post(this.url + 'stay/pay', dto, { headers: this.headers }).pipe(delay(2000));
    }

    changeStateStay(id: number): Observable<any> {
        //let headers = new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded');
        return this._http.patch(this.url + 'stay/changestate/' + id, { headers: this.headers });
    }

}
