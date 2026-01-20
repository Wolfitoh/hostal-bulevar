import { Product } from "./product";

export class DetailSale {
    constructor(
        public price_x_unity: number,
        public quantity: number,
        public product: Product,
    ) { }
}