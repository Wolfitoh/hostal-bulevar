import { TypePayment } from "./type-payment";

export class Payment {
    constructor(
        public id: number,
        public date: Date,
        public amount: number,
        public state: string,
        public type: TypePayment,
    ) { }
}