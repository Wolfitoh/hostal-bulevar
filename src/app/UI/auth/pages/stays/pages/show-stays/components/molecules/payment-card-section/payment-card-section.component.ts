import { Component, Input, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Payment } from 'src/app/domain/models/payment';
import { Stay } from 'src/app/domain/models/stay';
import { PayStayModalComponent } from '../../organisms/pay-stay-modal/pay-stay-modal.component';

@Component({
  selector: 'app-payment-card-section',
  templateUrl: './payment-card-section.component.html',
  styleUrls: ['./payment-card-section.component.css']
})
export class PaymentCardSectionComponent implements OnInit {
  @Input() stay: Stay;

  constructor(
    private dialog: MatDialog
  ) { }

  ngOnInit() {
  }
  payStay() {
    const dialogRef = this.dialog.open(PayStayModalComponent, {
      panelClass: 'create-room-modal',
      data: this.stay
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });

  }

}
