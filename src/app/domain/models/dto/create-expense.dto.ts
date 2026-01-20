export class CreateExpenseDto {
    constructor(
        public monto: number,
        public type: number,
        public user: string,
        public description?: string,
    ) { }
}