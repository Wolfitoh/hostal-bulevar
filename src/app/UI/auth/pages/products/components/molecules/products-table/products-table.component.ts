import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Store } from '@ngrx/store';
import { Product } from 'src/app/domain/models/product';

import { ProductUpdateStockComponent } from '../product-update-stock/product-update-stock.component';
import { selectProductDeleteState, selectProductLoadState, selectProducts } from 'src/app/UI/auth/state/auth.selector';
import { AppState, AppState as AuthS } from 'src/app/UI/auth/state/auth.reducer';
import { deleteProduct, openModal } from 'src/app/UI/auth/state/auth.actions';

@Component({
  selector: 'app-products-table',
  templateUrl: './products-table.component.html',
  styleUrls: ['./products-table.component.scss']
})
export class ProductsTableComponent implements OnInit {
  //Propiedades utilizadas para Editar y Eliminar
  index: number;
  id: number;

  displayedColumns: string[] = ['id', 'name', 'description', 'price', 'stock', 'acciones'];
  dataSource: MatTableDataSource<Product>;

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  loading$: boolean;
  deleting$: boolean;
  errorDelete$: any;
  errorLoad$: any;

  constructor(private store: Store<AppState>,
    private _snackBar: MatSnackBar,
    private storeauth: Store<AuthS>,
    private dialog: MatDialog) { }

  ngOnInit() {
    this.store.select(selectProductLoadState).subscribe(({ errors, loading }) => {
      this.errorLoad$ = errors != null ? "No hay datos para mostrar" : null;
      this.loading$ = loading;
    })
    this.storeauth.select(selectProducts).subscribe((users) => {
      this.dataSource = new MatTableDataSource(users);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });

    this.store.select(selectProductDeleteState).subscribe(({ errors, loading, done }) => {
      this.deleting$ = loading;

      if (errors != null) {
        this._snackBar.open("Algo salió mal", "Error", {
          duration: 4000,
          horizontalPosition: 'right',
          verticalPosition: 'top',
          panelClass: ['error-alert']
        });
      }
      if (done) {
        this._snackBar.open("Eliminado correctamente", "Correcto", {
          duration: 4000,
          horizontalPosition: 'right',
          verticalPosition: 'top',
          panelClass: ['success-alert']
        });

      }
    })
  }

  addStock(product: Product) {
    const dialogRef = this.dialog.open(ProductUpdateStockComponent, {
      panelClass: 'create-room-modal',
      data: product
    });
  }

  onEdit(producto: Product) {
    this.store.dispatch(openModal({ producto }));
  }

  onDelete() {
    this.store.dispatch(deleteProduct({ id: this.id }));
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

}
