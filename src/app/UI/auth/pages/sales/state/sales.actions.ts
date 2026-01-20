import { createAction, props } from "@ngrx/store";
import { CreateSaleDto } from "src/app/domain/models/dto/create-sale.dto";
import { UpdateSaleDto } from "src/app/domain/models/dto/update-sale.dto";
import { Product } from "src/app/domain/models/product";
import { Sale } from "src/app/domain/models/sale";

// [**LOAD Actions**]
export const loadSales = createAction(
    '[Sales] Load list of sales',
);

export const loadedSales = createAction(
    '[Sales] Loaded success',
    props<{ ventas: Sale[] }>()
)

export const salesNotFound = createAction(
    '[Sales] Load sales not found results',
    props<{ error: any }>()
);

export const openModal = createAction(
    '[Sales] Open View Modal',
    props<{ venta: Sale }>()
);

export const closeModal = createAction(
    '[Sales] Close View Modal'
);

// [**CREATE Actions**]

export const createSaleInstance = createAction(
    '[Sales] Create instance'
);

export const createSale = createAction(
    '[Sales] Create new Sale',
    props<{ venta: CreateSaleDto }>()
);

export const createdSale = createAction(
    '[Sales] Created Sale success',
    props<{ newSale: Sale }>()
)

export const createSaleFailure = createAction(
    '[Sales] Create Sale failure',
    props<{ error: any }>()
);

// [**DELETE Actions**]
export const deleteSale = createAction(
    '[Sales] Delete sale',
    props<{ id: number }>()
);

export const deletedSale = createAction(
    '[Sales] Deleted sale success',
    props<{ id: number }>()
);

export const deletedSaleFailure = createAction(
    '[Sales] Deleted sale failure',
    props<{ error: any }>()
);

// // [**UPDATE Actions**]

export const updateSale = createAction(
    '[Sales] Update sales',
    props<{ venta: UpdateSaleDto }>()
);

export const updatedSale = createAction(
    '[Sales] Updated sale success',
    props<{ venta: Sale }>()
)

export const updateSaleFailure = createAction(
    '[Sales] Update Sale failure',
    props<{ error: any }>()
);

export const updateSaleInstance = createAction(
    '[Sales] Update instance'
);

// [**LOAD Products**]
export const loadProductsForSale = createAction(
    '[Sales] Load list of products',
);

export const loadedProductsForSale = createAction(
    '[Sales] Loaded list of products success',
    props<{ productos: Product[] }>()
)