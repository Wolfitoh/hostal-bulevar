import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { loadProducts } from 'src/app/UI/auth/state/auth.actions';
import { AppState } from 'src/app/UI/auth/state/auth.reducer';


@Component({
  selector: 'app-product-second-block',
  templateUrl: './product-second-block.component.html',
  styleUrls: ['./product-second-block.component.css']
})
export class ProductSecondBlockComponent implements OnInit {

  constructor(
    private store: Store<AppState>
  ) { }

  ngOnInit() {
    this.store.dispatch(loadProducts());
  }

}
