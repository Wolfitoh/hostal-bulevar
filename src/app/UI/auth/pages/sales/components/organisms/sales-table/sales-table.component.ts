import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Store } from '@ngrx/store';
import { DetailSale } from 'src/app/domain/models/detail-sale';
import { Sale } from 'src/app/domain/models/sale';
import { deleteSale, openModal } from '../../../state/sales.actions';
import { AppState } from '../../../state/sales.reducer';
import { selectSaleDeleteState, selectSaleLoadState, selectSales } from '../../../state/sales.selector';
import { UpdateSaleModalComponent } from '../update-sale-modal/update-sale-modal.component';

@Component({
  selector: 'app-sales-table',
  templateUrl: './sales-table.component.html',
  styleUrls: ['./sales-table.component.scss']
})
export class SalesTableComponent implements OnInit {
  panelOpenState = false;
  //Propiedades utilizadas para Editar y Eliminar
  index: number;
  id: number;

  displayedColumns: string[] = ['id', 'fecha', 'productos', 'creador', 'acciones'];
  dataSource: MatTableDataSource<Sale>;

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  loading$: boolean;
  deleting$: boolean;
  errorDelete$: any;
  errorLoad$: any;
  stays: Array<Sale>;


  constructor(private store: Store<AppState>,
    private _snackBar: MatSnackBar,
    private matDialog: MatDialog,
    private dialog: MatDialog) { }

  ngOnInit() {
    this.store.select(selectSaleLoadState).subscribe(({ errors, loading }) => {
      this.errorLoad$ = errors != null ? "No hay datos para mostrar" : null;
      this.loading$ = loading;
    })

    this.store.select(selectSales).subscribe((estancias) => {
      this.dataSource = new MatTableDataSource(estancias);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
      this.stays = estancias;
    });

    this.store.select(selectSaleDeleteState).subscribe(({ errors, loading, done }) => {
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

  onEdit(venta: Sale): void {
    this.matDialog.open(UpdateSaleModalComponent, {
      panelClass: 'create-room-modal',
      data: venta
    });
  }

  onDelete() {
    this.store.dispatch(deleteSale({ id: this.id }));
  }

  calcularTotal(datails: Array<DetailSale>): number {
    let total = 0;
    datails.forEach(detail => {
      total = total + (detail.price_x_unity * detail.quantity);
    });
    return total;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

}
