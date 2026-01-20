import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Store } from '@ngrx/store';
import { Stay } from 'src/app/domain/models/stay';
import * as XLSX from 'xlsx';
import { AppState } from '../../../../../state/stays.reducers';
import { selectStays } from '../../../../../state/stays.selectors';

@Component({
  selector: 'app-export-to-modal',
  templateUrl: './export-to-modal.component.html',
  styleUrls: ['./export-to-modal.component.css']
})
export class ExportToModalComponent implements OnInit {

  displayedColumns: string[] = ['id', 'start_day', 'finish_day', 'room.id', 'payment', 'owner', 'amount'];
  dataSource: MatTableDataSource<Stay>;
  @ViewChild(MatSort) sort: MatSort;

  stays: Array<Stay>

  constructor(
    public dialogRef: MatDialogRef<ExportToModalComponent>,
    private store: Store<AppState>
  ) {
  }

  start_day: Date | null;
  finish_day: Date | null;


  exportToExcel(): void {
    var worksheet: XLSX.WorkSheet;
    let element = document.getElementById('stays-table');

    worksheet = XLSX.utils.table_to_sheet(element);

    const book: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(book, worksheet, 'Sheet1');

    XLSX.writeFile(book, 'Estancias.xlsx');
  }

  compararFechas(fechaFin: Date): boolean {
    const date = new Date(fechaFin);
    return date < new Date() ? true : false;
  }

  cleanFilters() {
    this.start_day = null;
    this.finish_day = null;
    this.dataSource = new MatTableDataSource(this.stays);
  }

  ngOnInit(): void {
    this.store.select(selectStays).subscribe((estancias) => {
      this.dataSource = new MatTableDataSource(estancias);
      this.dataSource.sort = this.sort;
      this.stays = estancias;
    });
  }

  calcularMonto(stay: Stay): number {
    const time = new Date(stay.finish_day).getTime() - new Date(stay.start_day).getTime();

    if (stay.isforDay) {
      return stay.room.rate.rate_x_day * (time / (1000 * 60 * 60 * 24));
    } else {
      return stay.room.rate.rate_x_hour * (time / (1000 * 60 * 60));
    }
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  onSearch() {
    if (this.start_day != null && this.finish_day) {
      const fechasFiltradas = this.stays
        .filter((stay: Stay) => new Date(stay.start_day) > new Date(this.start_day!) && new Date(stay.start_day) < new Date(this.finish_day!));
      this.dataSource = new MatTableDataSource(fechasFiltradas);
    }
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

}
