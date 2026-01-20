import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CreateExpenseModalComponent } from '../../organisms/create-expense-modal/create-expense-modal.component';

@Component({
  selector: 'app-expense-add-button',
  templateUrl: './expense-add-button.component.html',
  styleUrls: ['./expense-add-button.component.css']
})
export class ExpenseAddButtonComponent implements OnInit {

  constructor(private dialog: MatDialog) { }

  ngOnInit() {
  }

  openModalCreate(): void {
    const dialogRef = this.dialog.open(CreateExpenseModalComponent, {
      panelClass: 'create-room-modal'
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });
  }

}
