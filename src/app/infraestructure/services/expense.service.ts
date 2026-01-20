import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Global } from './global';
import { delay } from 'rxjs/operators';
import { CreateExpenseDto } from 'src/app/domain/models/dto/create-expense.dto';
import { UpdateExpenseDto } from 'src/app/domain/models/dto/update-expense.dto';
import { AuthService } from './auth.service';

@Injectable({
    providedIn: 'root'
})
export class ExpenseService {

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

    getExpenses(): Observable<any> {
        return this._http.get(this.url + 'expense', { headers: this.headers }).pipe(delay(1000))
    }

    deleteExpense(id: any): Observable<any> {
        return this._http.delete(this.url + 'expense/' + id, { headers: this.headers }).pipe(delay(2000));
    }

    updateExpense(dto: UpdateExpenseDto): Observable<any> {
        //let headers = new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded');
        return this._http.patch(this.url + 'expense', dto, { headers: this.headers }).pipe(delay(2000));
    }

    saveExpense(object: CreateExpenseDto): Observable<any> {
        return this._http.post(this.url + 'expense', object, { headers: this.headers }).pipe(delay(2000));
    }

}
