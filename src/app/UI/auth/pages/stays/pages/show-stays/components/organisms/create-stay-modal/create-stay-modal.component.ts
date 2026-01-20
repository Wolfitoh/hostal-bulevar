import { Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, FormGroupDirective, NgForm, UntypedFormBuilder, Validators } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { CreateStayDto } from 'src/app/domain/models/dto/create-stay-dto';
import { Room } from 'src/app/domain/models/room';
import { createStay, createStayInstance, loadActiveRooms } from '../../../../../state/stays.actions';
import { AppState } from '../../../../../state/stays.reducers';
import { selectActiveRooms, selectStayCreateState } from '../../../../../state/stays.selectors';

/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

@Component({
  selector: 'app-create-stay-modal',
  templateUrl: './create-stay-modal.component.html',
  styleUrls: ['./create-stay-modal.component.css']
})
export class CreateStayModalComponent implements OnInit, OnDestroy {
  @ViewChild('formDirective') formDirective: FormGroupDirective
  @ViewChild('picker') picker: any;

  @Input() mensaje: any;
  stayForm: FormGroup;

  public activeRooms: Array<Room>;
  public status: string;
  creating$: boolean;
  error$: any;

  public user = localStorage.getItem('uuid');

  matcher = new MyErrorStateMatcher();
  createSubs: Subscription;

  typesStay = [
    { value: 1, viewValue: 'Por horas' },
    { value: 2, viewValue: 'Por dias' },
  ];

  constructor(
    public dialogRef: MatDialogRef<CreateStayModalComponent>,
    public fb: UntypedFormBuilder,
    private store: Store<AppState>,
    private _snackBar: MatSnackBar,
  ) {
    this.stayForm = this.fb.group({
      room: ['', [Validators.required]],
      observations: ['', [Validators.maxLength(400)]],
      type: ['', [Validators.required]],
      start_day: ['', [Validators.required]],
      finish_day: ['', [Validators.required]],
    });
    this.store.dispatch(loadActiveRooms());
  }
  ngOnDestroy(): void {

    this.createSubs.unsubscribe
  }

  ngOnInit() {
    this.createSubs = this.store.select(selectStayCreateState).subscribe(({ errors, loading, done }) => {
      this.error$ = errors != null ? errors : null;
      this.creating$ = loading;

      if (done) {
        this._snackBar.open("Registrado Correctamente", "Correcto", {
          duration: 4000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          panelClass: ['success-alert']
        });
        this.stayForm.reset();
        this.formDirective.resetForm();
        this.store.dispatch(createStayInstance());
        this.dialogRef.close();
      }
    })

    this.store.select(selectActiveRooms).subscribe((activeRooms) => {
      if (activeRooms != null) {
        const arooms: Array<Room> = activeRooms.filter(h => h.state == "Disponible");
        this.activeRooms = arooms;
      } else {
        this.activeRooms = activeRooms;
      }
    })
  }

  onSubmit(formDirective: FormGroupDirective) {
    const estancia: CreateStayDto = {
      room: this.stayForm.value.room,
      isforDay: this.stayForm.value.type == 2 ? true : false,
      finish_day: this.stayForm.value.finish_day,
      start_day: this.stayForm.value.start_day,
      user: this.user!
    };

    if (this.stayForm.value.observations) estancia.observations = this.stayForm.value.observations;
    this.store.dispatch(createStay({ estancia }));
  }

  onNoClick(): void {
    this.dialogRef.close();
  }


}
