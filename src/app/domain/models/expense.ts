import { TypeExpense } from "./type-expense";
import { User } from "./user";

export class Expense {
    constructor(
        public id: number,
        public description: string,
        public monto: number,
        public user: User,
        public type: TypeExpense,
        public createdAt: Date,
    ) { }
}