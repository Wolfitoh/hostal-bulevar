import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Store } from '@ngrx/store';
import { PayStayDto } from 'src/app/domain/models/dto/pay-stay.dto';
import { Stay } from 'src/app/domain/models/stay';
import { changeStateStay, loadActiveRooms, loadTypesPayment, openModal } from '../../../../../state/stays.actions';
import { AppState } from '../../../../../state/stays.reducers';
import { selectStayLoadState, selectStays } from '../../../../../state/stays.selectors';
import { PayStayModalComponent } from '../../organisms/pay-stay-modal/pay-stay-modal.component';
import * as XLSX from 'xlsx';
import { ExportToModalComponent } from '../../organisms/export-to-modal/export-to-modal.component';
import { UpdateStayModalComponent } from '../../organisms/update-stay-modal/update-stay-modal.component';

@Component({
  selector: 'app-stays-table',
  templateUrl: './stays-table.component.html',
  styleUrls: ['./stays-table.component.scss']
})
export class StaysTableComponent implements OnInit {

  //Propiedades utilizadas para Editar y Eliminar
  index: number;
  id: number;

  displayedColumns: string[] = ['id', 'state', 'start_day', 'finish_day', 'room.id', 'payment', 'owner', 'acciones'];
  dataSource: MatTableDataSource<Stay>;

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  loading$: boolean;
  deleting$: boolean;
  errorDelete$: any;
  errorLoad$: any;
  stays: Array<Stay>;


  constructor(private store: Store<AppState>,
    private _snackBar: MatSnackBar,
    private dialog: MatDialog) { }

  name = 'ExcelSheet.xlsx';
  exportToExcel(): void {
    let element = document.getElementById('stays-tbale');
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.dataSource.data);

    const book: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(book, worksheet, 'Sheet1');

    XLSX.writeFile(book, this.name);
  }

  compararFechas(fechaFin: Date): boolean {
    const date = new Date(fechaFin);
    return date < new Date() ? true : false;
  }

  ngOnInit() {
    this.store.dispatch(loadTypesPayment());
    this.store.select(selectStayLoadState).subscribe(({ errors, loading }) => {
      this.errorLoad$ = errors != null ? "No hay datos para mostrar" : null;
      this.loading$ = loading;
    })

    this.store.select(selectStays).subscribe((estancias) => {

      const changeState: Array<Stay> = estancias.filter(e => new Date(e.finish_day) < new Date() && e.state != 'Terminada');

      if (changeState != null) {
        changeState.forEach(stay => {
          this.store.dispatch(changeStateStay({ id: stay.id }));
        });
      }

      this.dataSource = new MatTableDataSource(estancias);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
      this.stays = estancias;
    });

  }

  onOpenViewModal(estancia: Stay) {
    this.store.dispatch(openModal({ estancia }));
  }

  onFinalizeStay() {
    console.log(this.id)
    this.store.dispatch(changeStateStay({ id: this.id }));
  }

  payStay(stay: Stay) {
    const dialogRef = this.dialog.open(PayStayModalComponent, {
      panelClass: 'create-room-modal',
      data: stay
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });

  }

  exportTo() {
    const dialogRef = this.dialog.open(ExportToModalComponent, {
      panelClass: 'create-room-modal',
      data: this.stays
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });

  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }


}
