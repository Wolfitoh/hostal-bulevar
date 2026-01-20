import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Global } from './global';
import { delay } from 'rxjs/operators';
import { CreateUserDto } from 'src/app/domain/models/dto/create-user.dto';
import { CreateRoomDto } from 'src/app/domain/models/dto/create-room.dto';
import { AuthService } from './auth.service';

@Injectable({
    providedIn: 'root'
})
export class RoomService {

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

    getRooms(): Observable<any> {
        return this._http.get(this.url + 'room', { headers: this.headers }).pipe(delay(1000));
    }

    deleteRoom(id: any): Observable<any> {
        return this._http.delete(this.url + 'room/' + id, { headers: this.headers }).pipe(delay(2000));
    }

    updateRoom(dto: CreateRoomDto): Observable<any> {
        //let headers = new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded');
        return this._http.patch(this.url + 'room', dto, { headers: this.headers }).pipe(delay(2000));
    }

    saveRoom(object: CreateRoomDto): Observable<any> {
        return this._http.post(this.url + 'room', object, { headers: this.headers }).pipe(delay(2000));
    }

}
