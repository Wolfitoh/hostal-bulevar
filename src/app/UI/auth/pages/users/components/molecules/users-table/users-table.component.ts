import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Store } from '@ngrx/store';
import { User } from 'src/app/domain/models/user';
import { selectUserDeleteState, selectUserLoadState, selectUsers } from 'src/app/state/selectors/users.selectors';
import { AppState } from 'src/app/state/reducers/users.reducers';
import { deleteUser, openModal } from 'src/app/state/actions/users.actions';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-users-table',
  templateUrl: './users-table.component.html',
  styleUrls: ['./users-table.component.scss']
})
export class UsersTableComponent implements OnInit {
  //Propiedades utilizadas para Editar y Eliminar
  index: number;
  id: string;

  displayedColumns: string[] = ['name', 'lastname', 'dni', 'user', 'rol', 'email', 'acciones'];
  dataSource: MatTableDataSource<User>;

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  loading$: boolean;
  deleting$: boolean;
  errorDelete$: any;
  errorLoad$: any;

  constructor(private store: Store<AppState>,
    private _snackBar: MatSnackBar,) { }

  ngOnInit() {

    this.store.select(selectUserLoadState).subscribe(({ errors, loading }) => {
      this.errorLoad$ = errors != null ? "No hay datos para mostrar" : null;
      this.loading$ = loading;
    })

    this.store.select(selectUserDeleteState).subscribe(({ errors, loading, done }) => {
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

    this.store.select(selectUsers).subscribe((users) => {
      this.dataSource = new MatTableDataSource(users);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });

  }

  onEdit(usuario: User) {
    this.store.dispatch(openModal({ usuario }));
  }

  onDelete() {
    if (localStorage.getItem('uuid') != this.id) {
      this.store.dispatch(deleteUser({ id: this.id }));
    } else {
      this._snackBar.open("No puedes eliminar tu propio usuario", "Error", {
        duration: 4000,
        horizontalPosition: 'right',
        verticalPosition: 'top',
        panelClass: ['error-alert']
      });
    }
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

}
