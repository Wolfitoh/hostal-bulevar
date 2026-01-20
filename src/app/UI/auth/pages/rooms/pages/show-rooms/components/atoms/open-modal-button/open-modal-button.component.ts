import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CreateRoomModalComponent } from '../../organisms/create-room-modal/create-room-modal.component';

@Component({
  selector: 'app-open-modal-button',
  templateUrl: './open-modal-button.component.html',
  styleUrls: ['./open-modal-button.component.css']
})
export class OpenModalButtonComponent implements OnInit {

  constructor(private dialog: MatDialog) { }

  ngOnInit() {
  }
  openModalCreate(): void {
    const dialogRef = this.dialog.open(CreateRoomModalComponent, {
      panelClass: 'create-room-modal'
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });
  }

}
