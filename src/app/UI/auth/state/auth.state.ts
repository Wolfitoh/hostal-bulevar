import { Product } from "src/app/domain/models/product";
import { Sale } from "src/app/domain/models/sale";
import { CRUDState } from "src/app/state/models/crud.state";

export interface AuthState {
    products: Array<Product>;
    load: CRUDState;
    delete: CRUDState;
    selected: Product | null;
    create: CRUDState;
    update: CRUDState;
    updateStock: CRUDState;
}