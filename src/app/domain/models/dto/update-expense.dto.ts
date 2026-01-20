export class UpdateExpenseDto {
    constructor(
        public monto: number,
        public type: number,
        public description?: string,
        public id?: number,
    ) { }
}