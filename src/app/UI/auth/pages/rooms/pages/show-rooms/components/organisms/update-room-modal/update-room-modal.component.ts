import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Component, Input, OnDestroy, OnInit, ViewChild, Inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormGroupDirective, NgForm, Validators } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { Store } from '@ngrx/store';

import { MatSnackBar } from '@angular/material/snack-bar';

import { selectRoomCreateState, selectRoomUpdateState } from '../../../../../state/rooms.selectors';
import { AppState } from '../../../../../state/rooms.reducers';
import { createRoom, createRoomInstance, updateRoom, updateRoomInstance } from '../../../../../state/rooms.actions';
import { CreateRoomDto } from 'src/app/domain/models/dto/create-room.dto';
import { Subscription } from 'rxjs';
import { Room } from 'src/app/domain/models/room';
import { Rate } from 'src/app/domain/models/rate';
import { StateRoom } from 'src/app/domain/models/entities/state-room';

/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

@Component({
  selector: 'app-update-room-modal',
  templateUrl: './update-room-modal.component.html',
  styleUrls: ['./update-room-modal.component.css']
})
export class UpdateRoomModalComponent implements OnInit, OnDestroy {

  stateRoom: StateRoom[] = [
    { value: 'Disponible', viewValue: 'Disponible' },
    { value: 'Ocupada', viewValue: 'Ocupada' },
    { value: 'Mantenimiento', viewValue: 'Mantenimiento' }
  ]; //Opciones para el select

  @ViewChild('formDirective') formDirective: FormGroupDirective

  public roomEdit: Room; //Datos de usuario a modificar

  @Input() mensaje: any;
  roomForm: FormGroup;

  public status: string;
  updating$: boolean;
  error$: any;

  matcher = new MyErrorStateMatcher();
  createSubs: Subscription;

  constructor(
    public dialogRef: MatDialogRef<UpdateRoomModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { room: Room },
    public fb: FormBuilder,
    private store: Store<AppState>,
    private _snackBar: MatSnackBar,
  ) {
  }

  ngOnDestroy(): void {

    this.createSubs.unsubscribe
  }

  ngOnInit() {
    this.roomForm = this.fb.group({
      id: [this.data.room.id, [Validators.required, Validators.maxLength(5)]],
      description_short: [this.data.room.description_short, [Validators.required, Validators.minLength(3), Validators.maxLength(40)]],
      description: [this.data.room.description, [Validators.required, Validators.minLength(3), Validators.maxLength(4000)]],
      state: [this.data.room.state, [Validators.required]],
      rate_id: [this.data.room.rate.id, [Validators.required]],
      rate_x_hour: [this.data.room.rate.rate_x_hour, [Validators.required, Validators.pattern(/^[0-9]+([.][0-9]+)?$/)]],
      rate_x_day: [this.data.room.rate.rate_x_day, [Validators.required, Validators.pattern(/^[0-9]+([.][0-9]+)?$/)]],
      observations: [this.data.room.observations, [Validators.maxLength(400)]],
    });


    this.createSubs = this.store.select(selectRoomUpdateState).subscribe(({ errors, loading, done }) => {
      this.error$ = errors != null ? errors : null;
      this.updating$ = loading;

      if (done) {
        this._snackBar.open("Registrado Correctamente", "Correcto", {
          duration: 4000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          panelClass: ['success-alert']
        });
        this.roomForm.reset();
        this.formDirective.resetForm();
        this.store.dispatch(updateRoomInstance());
        this.dialogRef.close();
      }
    })
  }

  onSubmit(formDirective: FormGroupDirective) {
    const habitacion: CreateRoomDto = {
      id: this.roomForm.value.id,
      description_short: this.roomForm.value.description_short,
      state: this.roomForm.value.state,
      id_rate: parseInt(this.roomForm.value.rate_id),
      rate_x_day: this.roomForm.value.rate_x_day,
      rate_x_hour: this.roomForm.value.rate_x_hour,
    };
    if (this.roomForm.value.description) habitacion.description = this.roomForm.value.description;
    if (this.roomForm.value.observations) habitacion.observations = this.roomForm.value.observations;
    this.store.dispatch(updateRoom({ habitacion }));
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

}
