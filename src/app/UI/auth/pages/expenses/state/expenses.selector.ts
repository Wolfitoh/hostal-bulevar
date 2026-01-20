import { createSelector } from "@ngrx/store";
import { AppState } from "./expenses.reducer";
import { ExpenseState } from "./expenses.state";

export const selectExpensesFeature = (state: AppState) => state.gastos;

export const selectExpenses = createSelector(
    selectExpensesFeature,
    (state: ExpenseState) => state.expenses
);

export const selectExpenseLoadState = createSelector(
    selectExpensesFeature,
    (state: ExpenseState) => state.load
);

export const selectOpenModal = createSelector(
    selectExpensesFeature,
    (state: ExpenseState) => state.selected
);

export const selectExpenseDeleteState = createSelector(
    selectExpensesFeature,
    (state: ExpenseState) => state.delete
);

export const selectExpenseCreateState = createSelector(
    selectExpensesFeature,
    (state: ExpenseState) => state.create
);

export const selectExpenseUpdateState = createSelector(
    selectExpensesFeature,
    (state: ExpenseState) => state.update
);

export const selectExpenseUpdateDoneState = createSelector(
    selectExpensesFeature,
    (state: ExpenseState) => { state.update.done, state.selected }
);

export const selectTypesExpenses = createSelector(
    selectExpensesFeature,
    (state: ExpenseState) => state.typesExpense
);