import { createAction, props } from "@ngrx/store";
import { CreateExpenseDto } from "src/app/domain/models/dto/create-expense.dto";
import { UpdateExpenseDto } from "src/app/domain/models/dto/update-expense.dto";
import { Expense } from "src/app/domain/models/expense";
import { TypeExpense } from "src/app/domain/models/type-expense";

// [**LOAD Actions**]
export const loadExpenses = createAction(
    '[Expense] Load list of Expenses',
);

export const loadedExpenses = createAction(
    '[Expenses] Loaded success',
    props<{ expenses: Expense[] }>()
)

export const expenseNotFound = createAction(
    '[Expenses] Load expenses not found results',
    props<{ error: any }>()
);

export const openModal = createAction(
    '[Expenses] Open View Modal',
    props<{ gasto: Expense }>()
);

export const closeModal = createAction(
    '[Expenses] Close View Modal'
);

// [**CREATE Actions**]

export const createExpenseInstance = createAction(
    '[Expenses] Create instance'
);

export const createExpense = createAction(
    '[Expenses] Create new Expense',
    props<{ gasto: CreateExpenseDto }>()
);

export const createdExpense = createAction(
    '[Expenses] Created Expense success',
    props<{ newExpense: Expense }>()
)

export const createExpenseFailure = createAction(
    '[Expenses] Create Expense failure',
    props<{ error: any }>()
);

// [**DELETE Actions**]
export const deleteExpense = createAction(
    '[Expenses] Delete Expense',
    props<{ id: number }>()
);

export const deletedExpense = createAction(
    '[Expenses] Deleted Expense success',
    props<{ id: number }>()
);

export const deletedExpenseFailure = createAction(
    '[Expenses] Deleted Expense failure',
    props<{ error: any }>()
);

// // [**UPDATE Actions**]

export const updateExpense = createAction(
    '[Expenses] Update Expense',
    props<{ gasto: UpdateExpenseDto }>()
);

export const updatedExpense = createAction(
    '[Expenses] Updated Expense success',
    props<{ gasto: Expense }>()
)

export const updateExpenseFailure = createAction(
    '[Expenses] Update Expense failure',
    props<{ error: any }>()
);

export const updateExpenseInstance = createAction(
    '[Expenses] Update instance'
);

// [**LOAD Types Expenses Actions**]
export const loadTypesExpenses = createAction(
    '[Expense] Load list of Types Expenses',
);

export const loadedTypesExpenses = createAction(
    '[Expenses] Loaded list of Types Expenses success',
    props<{ typesExpense: TypeExpense[] }>()
)