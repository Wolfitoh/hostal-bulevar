import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from "@angular/core";
import { of } from 'rxjs';
import { mergeMap, catchError, map } from 'rxjs/operators';
import { Actions, createEffect, ofType } from "@ngrx/effects";
import * as expensesActions from './expenses.actions';
import { emitAlert } from 'src/app/state/actions/ui.actions';
import { ExpenseService } from 'src/app/infraestructure/services/expense.service';
import { TypeExpenseService } from 'src/app/infraestructure/services/type-expense.service';
import { Router } from '@angular/router';

@Injectable()
export class ExpensesEffects {

    loadExpenses$ = createEffect(() => this.actions$.pipe(
        ofType(expensesActions.loadExpenses),
        mergeMap(() => this.expenseService.getExpenses()
            .pipe(
                mergeMap(expenses => [
                    expensesActions.loadedExpenses({ expenses }),
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(expensesActions.expenseNotFound({ error: response.error.error }))
                }
                )
            ))
    )
    );

    createExpense$ = createEffect(() => this.actions$.pipe(
        ofType(expensesActions.createExpense),
        mergeMap((params) => this.expenseService.saveExpense(params.gasto)
            .pipe(
                map(newExpense => expensesActions.createdExpense({ newExpense })),
                catchError((error: HttpErrorResponse) => {
                    if (error.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(expensesActions.createExpenseFailure({ error: error.error.message }))
                })
            ))
    )
    );

    deleteExpense$ = createEffect(() => this.actions$.pipe(
        ofType(expensesActions.deleteExpense),
        mergeMap((params) => this.expenseService.deleteExpense(params.id)
            .pipe(
                mergeMap(response => [
                    expensesActions.deletedExpense({ id: params.id }),
                    emitAlert({ alert: { tittle: "Correcto", message: "Eliminado correctamente", type: "success" } })
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }

                    return of(emitAlert({ alert: { tittle: "Error", message: "Algo salio mal", type: "error" } }),
                        expensesActions.deletedExpenseFailure({ error: { errors: response.error.message, action: "delete" } })
                    )
                })
            ))
    )
    );

    updateExpense$ = createEffect(() => this.actions$.pipe(
        ofType(expensesActions.updateExpense),
        mergeMap((params) => this.expenseService.updateExpense(params.gasto)
            .pipe(
                mergeMap(gasto => [
                    expensesActions.updatedExpense({ gasto }),
                    emitAlert({ alert: { tittle: "Correcto", message: "Actualizado correctamente", type: "success" } }),
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                    }
                    return of(expensesActions.updateExpenseFailure({ error: response.error.message }))
                })
            ))
    )
    );

    loadTypeExpenses$ = createEffect(() => this.actions$.pipe(
        ofType(expensesActions.loadTypesExpenses),
        mergeMap(() => this.typeExpenseService.getTypesExpenses()
            .pipe(
                mergeMap(typesExpense => [
                    expensesActions.loadedTypesExpenses({ typesExpense }),
                ]),
            ))
    )
    );

    constructor(
        private actions$: Actions,
        private expenseService: ExpenseService,
        private typeExpenseService: TypeExpenseService,
        public router: Router
    ) { }
}