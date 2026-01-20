import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpensesComponent } from './expenses.component';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { expensesReducer } from './state/expenses.reducer';
import { ExpensesEffects } from './state/expenses.effects';
import { MatDialogModule } from '@angular/material/dialog';
import { ExpensesRoutingModule } from './expenses-routing.module';
import { SharedModule } from '../../shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatPaginatorModule } from '@angular/material/paginator';
import { HttpClientModule } from '@angular/common/http';
import { MatMenuModule } from '@angular/material/menu';
import { ExpensesTableComponent } from './components/organisms/expenses-table/expenses-table.component';
import { ExpenseAddButtonComponent } from './components/atoms/expense-add-button/expense-add-button.component';
import { CreateExpenseModalComponent } from './components/organisms/create-expense-modal/create-expense-modal.component';
import { UpdateExpenseModalComponent } from './components/organisms/update-expense-modal/update-expense-modal.component';
import { MatSelectModule } from '@angular/material/select';
import { ExportExpensesToModalComponent } from './components/organisms/export-expenses-to-modal/export-expenses-to-modal.component';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { NgxMatDatetimePickerModule, NgxMatNativeDateModule, NgxMatTimepickerModule } from '@angular-material-components/datetime-picker';
import { ExportExpensesToButtonComponent } from './components/atoms/export-expenses-to-button/export-expenses-to-button.component';

@NgModule({
  imports: [
    CommonModule,
    MatDialogModule,
    CommonModule,
    ExpensesRoutingModule,
    SharedModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressBarModule,
    MatIconModule,
    MatButtonModule,
    MatSortModule,
    MatTableModule,
    MatTooltipModule,
    MatPaginatorModule,
    HttpClientModule,
    MatMenuModule,
    MatSelectModule,
    MatNativeDateModule,
    MatDatepickerModule,
    NgxMatDatetimePickerModule,
    NgxMatNativeDateModule,
    NgxMatTimepickerModule,
    StoreModule.forFeature('gastos', expensesReducer),
    EffectsModule.forFeature([ExpensesEffects]),
  ],
  declarations: [
    ExpensesComponent,
    ExpensesTableComponent,
    ExpenseAddButtonComponent,
    CreateExpenseModalComponent,
    UpdateExpenseModalComponent,
    ExportExpensesToModalComponent,
    ExportExpensesToButtonComponent,
  ]
})
export class ExpensesModule { }
