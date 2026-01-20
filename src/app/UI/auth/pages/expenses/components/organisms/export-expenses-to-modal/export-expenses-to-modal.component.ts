import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Store } from '@ngrx/store';
import { Expense } from 'src/app/domain/models/expense';
import { AppState } from '../../../state/expenses.reducer';
import * as XLSX from 'xlsx';
import { selectExpenses } from '../../../state/expenses.selector';

@Component({
  selector: 'app-export-expenses-to-modal',
  templateUrl: './export-expenses-to-modal.component.html',
  styleUrls: ['./export-expenses-to-modal.component.scss']
})
export class ExportExpensesToModalComponent implements OnInit {

  displayedColumns: string[] = ['id', 'description', 'type', 'creacion', 'creador', 'monto'];
  dataSource: MatTableDataSource<Expense>;
  @ViewChild(MatSort) sort: MatSort;

  expenses: Array<Expense>

  constructor(
    public dialogRef: MatDialogRef<ExportExpensesToModalComponent>,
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

    XLSX.writeFile(book, 'Gastos.xlsx');
  }

  compararFechas(fechaFin: Date): boolean {
    const date = new Date(fechaFin);
    return date < new Date() ? true : false;
  }

  cleanFilters() {
    this.start_day = null;
    this.finish_day = null;
    this.dataSource = new MatTableDataSource(this.expenses);
  }

  ngOnInit(): void {
    this.store.select(selectExpenses).subscribe((gastos) => {
      this.dataSource = new MatTableDataSource(gastos);
      this.dataSource.sort = this.sort;
      this.expenses = gastos;
    });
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
      const fechasFiltradas = this.expenses
        .filter((expense: Expense) => new Date(expense.createdAt) > new Date(this.start_day!) && new Date(expense.createdAt) < new Date(this.finish_day!));
      this.dataSource = new MatTableDataSource(fechasFiltradas);
    }
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

}
