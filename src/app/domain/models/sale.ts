import { DetailSale } from "./detail-sale";
import { User } from "./user";

export class Sale {
    constructor(
        public id: number,
        public createdAt: Date,
        public user: User,
        public detailSale: Array<DetailSale>,
    ) { }
}