import { Iproduct } from "../entities/iproduct";

export class UpdateSaleDto {
    constructor(
        public products: Array<Iproduct>,
        public id: number,
    ) { }
}