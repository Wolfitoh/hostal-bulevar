import { Dialog } from '@angular/cdk/dialog';
import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { Room } from 'src/app/domain/models/room';
import { CustomDialogDeleteComponent } from 'src/app/UI/custom/custom-dialog-delete/custom-dialog-delete.component';
import { closeModal, deleteRoom, updateRoomInstance } from '../../../../../state/rooms.actions';
import { AppState } from '../../../../../state/rooms.reducers';
import { selectOpenModal, selectRoomDeleteState, selectRoomUpdateDoneState } from '../../../../../state/rooms.selectors';
import { UpdateRoomModalComponent } from '../update-room-modal/update-room-modal.component';

@Component({
  selector: 'app-room-detail-drawer',
  templateUrl: './room-detail-drawer.component.html',
  styleUrls: ['./room-detail-drawer.component.css']
})
export class RoomDetailDrawerComponent implements OnInit {
  room: Room;
  @ViewChild('modal') modal: ElementRef
  showModal: boolean = false; //propiedad que abre/cierra el modal de modificar
  deleting$: boolean;
  errorDelete$: any;
  constructor(private store: Store<AppState>,
    private _snackBar: MatSnackBar,
    private matDialog: MatDialog,
    public dialog: Dialog) { }

  ngOnInit() {
    this.store.select(selectOpenModal).subscribe((selected) => {
      if (selected != null) {
        this.room = selected;
        this.showModal = true;
      } else {
        this.showModal = false;
      }

    })

    this.store.select(selectRoomDeleteState).subscribe(({ errors, loading, done }) => {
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
  }

  onDelete() {
    this.dialog.open<string>(CustomDialogDeleteComponent, {
      data: {

        function: () => { this.store.dispatch(deleteRoom({ id: this.room.id })) }
      }
    },);
  }

  openModalUpdate(): void {
    const dialogRef = this.matDialog.open(UpdateRoomModalComponent, {
      panelClass: 'create-room-modal',
      data: { room: this.room }
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });
  }

  toggleModal() {
    this.modal.nativeElement.classList.add('animate__animated', 'animate__bounceOut', 'animate__faster');
    setTimeout(() => {
      this.showModal = false;
      this.store.dispatch(closeModal());
    }, 500);

  }


}
