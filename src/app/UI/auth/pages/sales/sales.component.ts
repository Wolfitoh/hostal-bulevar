import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { loadProductsForSale, loadSales } from './state/sales.actions';
import { AppState } from './state/sales.reducer';

@Component({
  selector: 'app-sales',
  templateUrl: './sales.component.html',
  styleUrls: ['./sales.component.css']
})
export class SalesComponent implements OnInit {

  constructor(private store: Store<AppState>) { }

  ngOnInit() {
    this.store.dispatch(loadSales());
    this.store.dispatch(loadProductsForSale());
  }

}
