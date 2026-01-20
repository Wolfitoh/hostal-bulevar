import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ExportToModalComponent } from '../../organisms/export-to-modal/export-to-modal.component';

@Component({
  selector: 'app-export-to-button',
  templateUrl: './export-to-button.component.html',
  styleUrls: ['./export-to-button.component.css']
})
export class ExportToButtonComponent implements OnInit {

  constructor(private dialog: MatDialog,) { }

  ngOnInit() {
  }

  exportTo() {
    const dialogRef = this.dialog.open(ExportToModalComponent, {
      panelClass: 'create-room-modal',
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });

  }

}
