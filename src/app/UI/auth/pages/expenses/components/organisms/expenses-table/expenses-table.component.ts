import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Store } from '@ngrx/store';
import { Expense } from 'src/app/domain/models/expense';
import { UpdateSaleModalComponent } from '../../../../sales/components/organisms/update-sale-modal/update-sale-modal.component';
import { deleteExpense } from '../../../state/expenses.actions';
import { AppState } from '../../../state/expenses.reducer';
import { selectExpenseDeleteState, selectExpenseLoadState, selectExpenses } from '../../../state/expenses.selector';
import { UpdateExpenseModalComponent } from '../update-expense-modal/update-expense-modal.component';

@Component({
  selector: 'app-expenses-table',
  templateUrl: './expenses-table.component.html',
  styleUrls: ['./expenses-table.component.scss']
})
export class ExpensesTableComponent implements OnInit {

  //Propiedades utilizadas para Editar y Eliminar
  index: number;
  id: number;

  displayedColumns: string[] = ['id', 'description', 'monto', 'type', 'creacion', 'creador', 'acciones'];
  dataSource: MatTableDataSource<Expense>;

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  loading$: boolean;
  deleting$: boolean;
  errorDelete$: any;
  errorLoad$: any;

  constructor(private store: Store<AppState>,
    private _snackBar: MatSnackBar,
    private matDialog: MatDialog,) { }

  ngOnInit() {
    this.store.select(selectExpenseLoadState).subscribe(({ errors, loading }) => {
      this.errorLoad$ = errors != null ? "No hay datos para mostrar" : null;
      this.loading$ = loading;
    })
    this.store.select(selectExpenses).subscribe((users) => {
      this.dataSource = new MatTableDataSource(users);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });

    this.store.select(selectExpenseDeleteState).subscribe(({ errors, loading, done }) => {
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

  onEdit(gasto: Expense): void {
    this.matDialog.open(UpdateExpenseModalComponent, {
      panelClass: 'create-room-modal',
      data: gasto
    });
  }

  onDelete() {
    this.store.dispatch(deleteExpense({ id: this.id }));
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

}
