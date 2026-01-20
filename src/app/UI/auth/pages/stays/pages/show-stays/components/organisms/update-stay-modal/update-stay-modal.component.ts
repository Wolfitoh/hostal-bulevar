import { Component, Inject, Input, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormGroupDirective, NgForm, Validators } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { UpdateStayDto } from 'src/app/domain/models/dto/update-stay.dto';
import { StateRoom } from 'src/app/domain/models/entities/state-room';
import { Room } from 'src/app/domain/models/room';
import { Stay } from 'src/app/domain/models/stay';
import { updateStay, updateStayInstance } from '../../../../../state/stays.actions';
import { AppState } from '../../../../../state/stays.reducers';
import { selectActiveRooms, selectStayUpdateState } from '../../../../../state/stays.selectors';

/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

@Component({
  selector: 'app-update-stay-modal',
  templateUrl: './update-stay-modal.component.html',
  styleUrls: ['./update-stay-modal.component.css']
})
export class UpdateStayModalComponent implements OnInit {
  stateRoom: StateRoom[] = [
    { value: 'Disponible', viewValue: 'Disponible' },
    { value: 'Ocupada', viewValue: 'Ocupada' },
    { value: 'Mantenimiento', viewValue: 'Mantenimiento' }
  ]; //Opciones para el select

  @ViewChild('formDirective') formDirective: FormGroupDirective

  public stayEdit: Stay; //Datos de usuario a modificar

  @Input() mensaje: any;
  stayeditForm: FormGroup;

  public status: string;
  updating$: boolean;
  error$: any;

  matcher = new MyErrorStateMatcher();
  createSubs: Subscription;
  activeRooms: Array<Room>;

  constructor(
    public dialogRef: MatDialogRef<UpdateStayModalComponent>,
    @Inject(MAT_DIALOG_DATA) public stay: Stay,
    public fb: FormBuilder,
    private store: Store<AppState>,
    private _snackBar: MatSnackBar,
  ) {
  }


  ngOnDestroy(): void {

    this.createSubs.unsubscribe
  }

  typesStay = [
    { value: 1, viewValue: 'Por horas' },
    { value: 2, viewValue: 'Por dias' },
  ];

  ngOnInit() {
    this.store.select(selectActiveRooms).subscribe((activeRooms) => {
      if (activeRooms != null) {
        const arooms: Array<Room> = activeRooms.filter(h => h.state == "Disponible" || h.id == this.stay.room.id);
        this.activeRooms = arooms;
      } else {
        this.activeRooms = activeRooms;
      }
    })

    this.stayeditForm = this.fb.group({
      room: [this.stay.room.id, [Validators.required]],
      observations: [this.stay.observations, [Validators.maxLength(400)]],
      type: [this.stay.isforDay ? 2 : 1, [Validators.required]],
      start_day: [this.stay.start_day, [Validators.required]],
      finish_day: [this.stay.finish_day, [Validators.required]],
      id: [this.stay.id, [Validators.required]],
    });

    this.createSubs = this.store.select(selectStayUpdateState).subscribe(({ errors, loading, done }) => {
      this.error$ = errors != null ? errors : null;
      this.updating$ = loading;

      if (done) {
        this._snackBar.open("Modificado Correctamente", "Correcto", {
          duration: 4000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          panelClass: ['success-alert']
        });
        this.stayeditForm.reset();
        this.formDirective.resetForm();
        this.store.dispatch(updateStayInstance());
        this.dialogRef.close();
      }
    })
  }

  onSubmit(formDirective: FormGroupDirective) {
    const estancia: UpdateStayDto = {
      id: this.stayeditForm.value.id,
      room: this.stayeditForm.value.room,
      isforDay: this.stayeditForm.value.type == 2 ? true : false,
      finish_day: this.stayeditForm.value.finish_day,
      start_day: this.stayeditForm.value.start_day,
    };

    if (this.stayeditForm.value.observations) estancia.observations = this.stayeditForm.value.observations;
    this.store.dispatch(updateStay({ estancia }));
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

}
