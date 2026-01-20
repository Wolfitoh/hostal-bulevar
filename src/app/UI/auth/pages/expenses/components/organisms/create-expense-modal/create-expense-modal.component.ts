import { FormGroup, FormGroupDirective, UntypedFormBuilder, Validators } from '@angular/forms';
import { Expense } from 'src/app/domain/models/expense';
import { Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MyErrorStateMatcher } from 'src/app/domain/models/entities/utils/error-state-matcher';
import { MatDialogRef } from '@angular/material/dialog';
import { AppState } from '../../../state/expenses.reducer';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { CreateExpenseDto } from 'src/app/domain/models/dto/create-expense.dto';
import { createExpense, createExpenseInstance } from '../../../state/expenses.actions';
import { selectExpenseCreateState, selectTypesExpenses } from '../../../state/expenses.selector';
import { TypeExpense } from 'src/app/domain/models/type-expense';

@Component({
  selector: 'app-create-expense-modal',
  templateUrl: './create-expense-modal.component.html',
  styleUrls: ['./create-expense-modal.component.css']
})
export class CreateExpenseModalComponent implements OnInit {

  @ViewChild('formDirective') formDirective: FormGroupDirective
  @ViewChild('picker') picker: any;

  @Input() mensaje: any;
  expenseForm: FormGroup;

  public status: string;
  creating$: boolean;
  error$: any;


  typesExpense: Array<TypeExpense>
  matcher = new MyErrorStateMatcher();

  constructor(
    public dialogRef: MatDialogRef<CreateExpenseModalComponent>,
    public fb: UntypedFormBuilder,
    private store: Store<AppState>,
    private _snackBar: MatSnackBar,
  ) {
    this.expenseForm = this.fb.group({
      description: ['', [Validators.maxLength(400)]],
      monto: ['', [Validators.required]],
      type: ['', [Validators.required]],
    });
  }

  ngOnInit() {
    this.store.select(selectTypesExpenses).subscribe((types) => {
      this.typesExpense = types;
    })

    this.store.select(selectExpenseCreateState).subscribe(({ errors, loading, done }) => {
      this.error$ = errors != null ? errors : null;
      this.creating$ = loading;

      if (done) {
        this._snackBar.open("Registrado Correctamente", "Correcto", {
          duration: 4000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          panelClass: ['success-alert']
        });
        this.expenseForm.reset();
        this.formDirective.resetForm();
        this.store.dispatch(createExpenseInstance());
        this.dialogRef.close();
      }
    })
  }

  onSubmit(formDirective: FormGroupDirective) {
    const gasto: CreateExpenseDto = {
      monto: this.expenseForm.value.monto,
      type: this.expenseForm.value.type,
      user: localStorage.getItem('uuid')!
    };

    if (this.expenseForm.value.description) gasto.description = this.expenseForm.value.description;

    this.store.dispatch(createExpense({ gasto }));
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

}
