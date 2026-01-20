import { Dialog } from '@angular/cdk/dialog';
import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { Stay } from 'src/app/domain/models/stay';
import { CustomDialogDeleteComponent } from 'src/app/UI/custom/custom-dialog-delete/custom-dialog-delete.component';
import { closeModal, deleteStay } from '../../../../../state/stays.actions';
import { AppState } from '../../../../../state/stays.reducers';
import { selectOpenModal, selectStayDeleteState } from '../../../../../state/stays.selectors';
import { UpdateStayModalComponent } from '../update-stay-modal/update-stay-modal.component';

@Component({
  selector: 'app-stay-detail-drawer',
  templateUrl: './stay-detail-drawer.component.html',
  styleUrls: ['./stay-detail-drawer.component.css']
})
export class StayDetailDrawerComponent implements OnInit {

  stay: Stay;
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
        this.stay = selected;
        this.showModal = true;
      } else {
        this.showModal = false;
      }

    })

    this.store.select(selectStayDeleteState).subscribe(({ errors, loading, done }) => {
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
        function: () => { this.store.dispatch(deleteStay({ id: this.stay.id })) }
      }
    },);
  }

  openModalUpdate(): void {
    this.matDialog.open(UpdateStayModalComponent, {
      panelClass: 'create-room-modal',
      data: this.stay
    });
  }

  toggleModal() {
    this.modal.nativeElement.classList.add('animate__animated', 'animate__bounceOut', 'animate__faster');
    setTimeout(() => {
      this.showModal = false;
      this.store.dispatch(closeModal());
    }, 500);

  }

  compararFechas(fechaFin: Date): boolean {
    const date = new Date(fechaFin);
    return date < new Date() ? true : false;
  }

}
