import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CreateSaleModalComponent } from '../../organisms/create-sale-modal/create-sale-modal.component';

@Component({
  selector: 'app-sale-add-button',
  templateUrl: './sale-add-button.component.html',
  styleUrls: ['./sale-add-button.component.css']
})
export class SaleAddButtonComponent implements OnInit {

  constructor(private dialog: MatDialog) { }

  ngOnInit() {
  }

  openModalCreate(): void {
    const dialogRef = this.dialog.open(CreateSaleModalComponent, {
      panelClass: 'create-room-modal'
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });
  }

}
