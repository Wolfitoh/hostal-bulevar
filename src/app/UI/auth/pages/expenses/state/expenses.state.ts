import { Expense } from "src/app/domain/models/expense";
import { TypeExpense } from "src/app/domain/models/type-expense";
import { CRUDState } from "src/app/state/models/crud.state";

export interface ExpenseState {
    expenses: Array<Expense>;
    load: CRUDState;
    delete: CRUDState;
    selected: Expense | null;
    create: CRUDState;
    update: CRUDState;
    typesExpense: Array<TypeExpense>;
}