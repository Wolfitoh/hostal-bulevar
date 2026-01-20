import { Component, Inject, Input, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormGroupDirective, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { UpdateExpenseDto } from 'src/app/domain/models/dto/update-expense.dto';
import { MyErrorStateMatcher } from 'src/app/domain/models/entities/utils/error-state-matcher';
import { Expense } from 'src/app/domain/models/expense';
import { TypeExpense } from 'src/app/domain/models/type-expense';
import { updateExpense, updateExpenseInstance } from '../../../state/expenses.actions';
import { AppState } from '../../../state/expenses.reducer';
import { selectExpenseUpdateState, selectTypesExpenses } from '../../../state/expenses.selector';

@Component({
  selector: 'app-update-expense-modal',
  templateUrl: './update-expense-modal.component.html',
  styleUrls: ['./update-expense-modal.component.css']
})
export class UpdateExpenseModalComponent implements OnInit {

  @ViewChild('formDirective') formDirective: FormGroupDirective

  public stayEdit: Expense; //Datos de usuario a modificar

  @Input() mensaje: any;
  expenseeditForm: FormGroup;

  public status: string;
  updating$: boolean;
  error$: any;

  matcher = new MyErrorStateMatcher();

  typesExpense: Array<TypeExpense>

  constructor(
    public dialogRef: MatDialogRef<UpdateExpenseModalComponent>,
    @Inject(MAT_DIALOG_DATA) public expense: Expense,
    public fb: FormBuilder,
    private store: Store<AppState>,
    private _snackBar: MatSnackBar,
  ) {
  }

  ngOnInit() {
    this.expenseeditForm = this.fb.group({
      id: [this.expense.id, [Validators.required]],
      description: [this.expense.description, [Validators.maxLength(400)]],
      monto: [this.expense.monto, [Validators.required]],
      type: [this.expense.type.id, [Validators.required]],
    });

    this.store.select(selectTypesExpenses).subscribe((types) => {
      this.typesExpense = types;
    })

    this.store.select(selectExpenseUpdateState).subscribe(({ errors, loading, done }) => {
      this.error$ = errors != null ? errors : null;
      this.updating$ = loading;

      if (done) {
        this._snackBar.open("Modificado Correctamente", "Correcto", {
          duration: 4000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          panelClass: ['success-alert']
        });
        this.expenseeditForm.reset();
        this.formDirective.resetForm();
        this.store.dispatch(updateExpenseInstance());
        this.dialogRef.close();
      }
    })
  }

  onSubmit() {
    const gasto: UpdateExpenseDto = {
      id: this.expenseeditForm.value.id,
      description: this.expenseeditForm.value.description,
      monto: this.expenseeditForm.value.monto,
      type: this.expenseeditForm.value.type,
    };

    if (this.expenseeditForm.value.description) gasto.description = this.expenseeditForm.value.description;
    this.store.dispatch(updateExpense({ gasto }));
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

}
