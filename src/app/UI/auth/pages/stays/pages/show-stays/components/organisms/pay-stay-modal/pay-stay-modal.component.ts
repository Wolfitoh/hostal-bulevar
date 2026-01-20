import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, FormGroupDirective, NgForm, UntypedFormBuilder, Validators } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { PayStayDto } from 'src/app/domain/models/dto/pay-stay.dto';
import { Stay } from 'src/app/domain/models/stay';
import { TypePayment } from 'src/app/domain/models/type-payment';
import { payStay, payStayInstance } from '../../../../../state/stays.actions';
import { AppState } from '../../../../../state/stays.reducers';
import { selectStayPayStayState, selectTypesPayment } from '../../../../../state/stays.selectors';

/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

@Component({
  selector: 'app-pay-stay-modal',
  templateUrl: './pay-stay-modal.component.html',
  styleUrls: ['./pay-stay-modal.component.css']
})
export class PayStayModalComponent implements OnInit, OnDestroy {

  @ViewChild('formDirective') formDirective: FormGroupDirective

  payStayForm: FormGroup;

  error$: any;

  public typesPayment: Array<TypePayment>

  matcher = new MyErrorStateMatcher();
  createSubs: Subscription;
  amount: number;
  stayID: number;

  paying$: boolean;

  constructor(
    public dialogRef: MatDialogRef<PayStayModalComponent>,
    public fb: UntypedFormBuilder,
    private store: Store<AppState>,
    private _snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public stay: Stay,
  ) {
    this.stayID = stay.id;
    const time = new Date(stay.finish_day).getTime() - new Date(stay.start_day).getTime();

    if (stay.isforDay) {
      this.amount = stay.room.rate.rate_x_day * (time / (1000 * 60 * 60 * 24));
    } else {
      this.amount = stay.room.rate.rate_x_hour * (time / (1000 * 60 * 60));
    }

    this.payStayForm = this.fb.group({
      stay: [this.stay.id, [Validators.required]],
      type_payment: ['', [Validators.required]],
    });
  }
  ngOnDestroy(): void {
    this.createSubs.unsubscribe
  }

  ngOnInit() {
    this.createSubs = this.store.select(selectStayPayStayState).subscribe(({ errors, loading, done }) => {
      this.error$ = errors != null ? errors : null;
      this.paying$ = loading;

      if (done) {
        this._snackBar.open("Registrado Correctamente", "Correcto", {
          duration: 4000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          panelClass: ['success-alert']
        });
        this.payStayForm.reset();
        this.formDirective.resetForm();
        this.store.dispatch(payStayInstance());
        this.dialogRef.close();
      }
    })

    this.store.select(selectTypesPayment).subscribe((typesPaymemt) => {
      console.log(typesPaymemt)
      this.typesPayment = typesPaymemt;
    })
  }

  onSubmit(formDirective: FormGroupDirective) {
    const payment: PayStayDto = {
      amount: this.amount,
      type_payment: this.payStayForm.value.type_payment,
      stay: this.stayID,
    };

    this.store.dispatch(payStay({ pago: payment }));
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
