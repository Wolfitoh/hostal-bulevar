export class PayStayDto {
    constructor(
        public stay: number,
        public amount: number,
        public type_payment: number,
    ) { }
}