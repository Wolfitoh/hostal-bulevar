import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ExportExpensesToModalComponent } from '../../organisms/export-expenses-to-modal/export-expenses-to-modal.component';


@Component({
  selector: 'app-export-expenses-to-button',
  templateUrl: './export-expenses-to-button.component.html',
  styleUrls: ['./export-expenses-to-button.component.css']
})
export class ExportExpensesToButtonComponent implements OnInit {


  constructor(private dialog: MatDialog,) { }

  ngOnInit() {
  }

  exportTo() {
    const dialogRef = this.dialog.open(ExportExpensesToModalComponent, {
      panelClass: 'create-room-modal',
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });

  }
}
