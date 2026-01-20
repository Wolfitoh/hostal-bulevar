import { createReducer, on } from "@ngrx/store";
import * as expensesActions from './expenses.actions';
import { AppState as State } from '../../../../../state/app.state';
import { ExpenseState } from "./expenses.state";
import { Expense } from "src/app/domain/models/expense";

export const initialState: ExpenseState = {
    load: {
        loading: false,
        errors: null,
        done: false,
    },
    create: {
        loading: false,
        errors: null,
        done: false,
    },
    delete: {
        loading: false,
        errors: null,
        done: false,
    },
    update: {
        loading: false,
        errors: null,
        done: false,
    },
    selected: null,
    expenses: [],
    typesExpense: [],
};

export interface AppState extends State {
    gastos: ExpenseState;
}

export const expensesReducer = createReducer(
    initialState,
    // [**LOAD Reducer**]
    on(expensesActions.loadExpenses, state => {
        return {
            ...state,
            load: { loading: true, errors: null, done: false }
        }
    }),
    on(expensesActions.loadedExpenses, (state, { expenses }) => {
        return {
            ...state,
            load: { loading: false, errors: null, done: true },
            expenses: [...expenses]
        }
    }),
    on(expensesActions.expenseNotFound, (state, { error }) => {
        return {
            ...state,
            load: { loading: false, errors: error, done: false },
        }
    }),
    // [**View Modal Reducer**]
    on(expensesActions.openModal, (state, { gasto }) => {
        return {
            ...state,
            selected: gasto,
        }
    }),
    on(expensesActions.closeModal, (state) => {
        return {
            ...state,
            selected: null,
            update: { loading: false, errors: null, done: false }
        }
    }),
    // // [**CREATE Reducer**]
    on(expensesActions.createExpenseInstance, state => {
        return {
            ...state,
            create: { loading: false, errors: null, done: false },
        }
    }),
    on(expensesActions.createExpense, state => {
        return {
            ...state,
            create: { loading: true, errors: null, done: false },
        }
    }),
    on(expensesActions.createdExpense, (state, { newExpense }) => {
        return {
            ...state,
            expenses: [newExpense, ...state.expenses],
            create: { loading: false, errors: null, done: true },
            load: { loading: false, errors: null, done: false },
        }
    }),
    on(expensesActions.createExpenseFailure, (state, { error }) => {
        return {
            ...state,
            create: { loading: false, errors: error, done: false },
        }
    }),
    // [**DELETE Reducer**]
    on(expensesActions.deleteExpense, state => {
        return {
            ...state,
            delete: { loading: true, errors: null, done: false },
        }
    }),
    on(expensesActions.deletedExpense, (state, { id }) => {

        const expenses: Array<Expense> = state.expenses.filter(h => h.id !== id);

        if (expenses.length == 0) {
            return {
                ...state,
                selected: null,
                delete: { loading: false, errors: null, done: true },
                load: { loading: false, errors: ["No hay datos para mostrar"], done: false },
                expenses,
            }
        }

        return {
            ...state,
            selected: null,
            delete: { loading: false, errors: null, done: true },
            expenses,
        }
    }),
    on(expensesActions.deletedExpenseFailure, (state, { error }) => {
        return {
            ...state,
            delete: { loading: false, errors: error, done: false },
        }
    }),
    // // [**UPDATE Reducer**]
    on(expensesActions.updateExpenseInstance, state => {
        return {
            ...state,
            update: { loading: false, errors: null, done: false },
        }
    }),
    on(expensesActions.updateExpense, state => {
        return {
            ...state,
            update: { loading: true, errors: null, done: false },
        }
    }),
    on(expensesActions.updatedExpense, (state, { gasto }) => {

        const index = state.expenses.findIndex(h => h.id === gasto.id);
        if (index >= 0) {
            const expenses = [
                ...state.expenses.slice(0, index),
                gasto,
                ...state.expenses.slice(index + 1)
            ];
            return {
                ...state,
                expenses,
                selected: gasto,
                update: { loading: false, errors: null, done: true },
            };
        }
        return {
            ...state,
            selected: gasto,
            update: { loading: false, errors: null, done: false },
        };
    }),
    on(expensesActions.updateExpenseFailure, (state, { error }) => {
        return {
            ...state,
            update: { loading: false, errors: error, done: false },
        }
    }),
    // [**LOAD Types Expense Reducer**]
    on(expensesActions.loadTypesExpenses, state => {
        return {
            ...state,
        }
    }),
    on(expensesActions.loadedTypesExpenses, (state, { typesExpense }) => {
        return {
            ...state,
            load: { loading: false, errors: null, done: true },
            typesExpense: [...typesExpense]
        }
    }),
);