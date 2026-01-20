import { MatDialogRef } from '@angular/material/dialog';
import { Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormGroupDirective, NgForm, Validators } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { Store } from '@ngrx/store';
import { CreateUserDto } from 'src/app/domain/models/dto/create-user.dto';

import { MatSnackBar } from '@angular/material/snack-bar';

import { selectRoomCreateState } from '../../../../../state/rooms.selectors';
import { AppState } from '../../../../../state/rooms.reducers';
import { createRoom, createRoomInstance } from '../../../../../state/rooms.actions';
import { CreateRoomDto } from 'src/app/domain/models/dto/create-room.dto';
import { Subscription } from 'rxjs';

/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

@Component({
  selector: 'app-create-room-modal',
  templateUrl: './create-room-modal.component.html',
  styleUrls: ['./create-room-modal.component.css']
})
export class CreateRoomModalComponent implements OnInit, OnDestroy {
  @ViewChild('formDirective') formDirective: FormGroupDirective

  @Input() mensaje: any;
  roomForm: FormGroup;

  public status: string;
  creating$: boolean;
  error$: any;

  matcher = new MyErrorStateMatcher();
  createSubs: Subscription;

  constructor(
    public dialogRef: MatDialogRef<CreateRoomModalComponent>,
    public fb: FormBuilder,
    private store: Store<AppState>,
    private _snackBar: MatSnackBar,
  ) {
    this.roomForm = this.fb.group({
      id: ['', [Validators.required, Validators.maxLength(5)]],
      description_short: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(40)]],
      description: ['', [Validators.maxLength(400)]],
      state: ['Disponible', [Validators.required]],
      rate_x_hour: ['', [Validators.required, Validators.pattern(/^[0-9]+([,][0-9]+)?$/)]],
      rate_x_day: ['', [Validators.required, Validators.pattern(/^[0-9]+([,][0-9]+)?$/)]],
      observations: ['', [Validators.maxLength(400)]],
    });
  }
  ngOnDestroy(): void {

    this.createSubs.unsubscribe
  }

  ngOnInit() {
    this.createSubs = this.store.select(selectRoomCreateState).subscribe(({ errors, loading, done }) => {
      this.error$ = errors != null ? errors : null;
      this.creating$ = loading;

      if (done) {
        this._snackBar.open("Registrado Correctamente", "Correcto", {
          duration: 4000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          panelClass: ['success-alert']
        });
        this.roomForm.reset();
        this.formDirective.resetForm();
        this.store.dispatch(createRoomInstance());
        this.dialogRef.close();
      }
    })
  }

  onSubmit(formDirective: FormGroupDirective) {
    const habitacion: CreateRoomDto = {
      id: this.roomForm.value.id,
      description_short: this.roomForm.value.description_short,
      state: this.roomForm.value.state,
      rate_x_day: this.roomForm.value.rate_x_day,
      rate_x_hour: this.roomForm.value.rate_x_hour,
    };
    if (this.roomForm.value.description) habitacion.description = this.roomForm.value.description;
    if (this.roomForm.value.observations) habitacion.observations = this.roomForm.value.observations;
    this.store.dispatch(createRoom({ habitacion }));
  }

  onNoClick(): void {
    this.dialogRef.close();
  }


}
