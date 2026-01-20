import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { loadExpenses, loadTypesExpenses } from './state/expenses.actions';
import { AppState } from './state/expenses.reducer';

@Component({
  selector: 'app-expenses',
  templateUrl: './expenses.component.html',
  styleUrls: ['./expenses.component.css']
})
export class ExpensesComponent implements OnInit {

  constructor(private store: Store<AppState>) { }

  ngOnInit() {
    this.store.dispatch(loadExpenses());
    this.store.dispatch(loadTypesExpenses());
  }

}
