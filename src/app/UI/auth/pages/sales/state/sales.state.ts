import { Product } from "src/app/domain/models/product";
import { Sale } from "src/app/domain/models/sale";
import { CRUDState } from "src/app/state/models/crud.state";

export interface SaleState {
    sales: Array<Sale>;
    load: CRUDState;
    delete: CRUDState;
    selected: Sale | null;
    create: CRUDState;
    update: CRUDState;
    products: Array<Product>;
}