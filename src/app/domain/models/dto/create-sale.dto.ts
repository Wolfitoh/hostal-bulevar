import { Iproduct } from "../entities/iproduct";

export class CreateSaleDto {
    constructor(
        public products: Array<Iproduct>,
        public user: string,
    ) { }
}