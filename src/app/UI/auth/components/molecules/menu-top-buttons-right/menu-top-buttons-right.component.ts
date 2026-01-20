import { Component, Input, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { AuthService } from 'src/app/infraestructure/services/auth.service';
import { logout } from 'src/app/state/actions/global-auth.actions';
import { AppState } from 'src/app/state/app.state';
import { selectProducts } from 'src/app/UI/auth/state/auth.selector';
import { AppState as AuthS } from 'src/app/UI/auth/state/auth.reducer';
import { Product } from 'src/app/domain/models/product';


@Component({
  selector: 'app-menu-top-buttons-right',
  templateUrl: './menu-top-buttons-right.component.html',
  styleUrls: ['./menu-top-buttons-right.component.css'],
  providers: [AuthService]
})
export class MenuTopButtonsRightComponent implements OnInit {

  public name = localStorage.getItem('nombre');


  productsWithoutStock: Array<Product>;

  constructor(private store: Store<AppState>,
    private storeauth: Store<AuthS>,) { }

  ngOnInit() {
    this.storeauth.select(selectProducts).subscribe((products) => {

      this.productsWithoutStock = products.filter(p => p.stock < 5);

    });

  }

  logout() {
    this.store.dispatch(logout());
  }

}
