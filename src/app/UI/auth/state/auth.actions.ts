import { createAction, props } from "@ngrx/store";
import { CreateProductDto } from "src/app/domain/models/dto/create-product.dto";
import { CreateSaleDto } from "src/app/domain/models/dto/create-sale.dto";
import { UpdateSaleDto } from "src/app/domain/models/dto/update-sale.dto";
import { UpdateStockProductDto } from "src/app/domain/models/dto/update-stock-product.dto";
import { Product } from "src/app/domain/models/product";
import { Sale } from "src/app/domain/models/sale";

// [**LOAD Products**]
export const loadProducts = createAction(
    '[Auth] Load list of products',
);

export const loadedProducts = createAction(
    '[Auth] Loaded list of products success',
    props<{ productos: Product[] }>()
)

export const productsNotFound = createAction(
    '[Products] Load products not found results',
    props<{ error: any }>()
);

export const openModal = createAction(
    '[Products] Open View Modal',
    props<{ producto: Product }>()
);

export const closeModal = createAction(
    '[Products] Close View Modal'
);


// // [**CREATE Actions**]

export const createProductInstance = createAction(
    '[Products] Create instance'
);

export const createProduct = createAction(
    '[Products] Create new Product',
    props<{ producto: CreateProductDto }>()
);

export const createdProduct = createAction(
    '[Products] Created Product success',
    props<{ newProduct: Product }>()
)

export const createProductFailure = createAction(
    '[Products] Create Product failure',
    props<{ error: any }>()
);

// [**DELETE Actions**]
export const deleteProduct = createAction(
    '[Products] Delete product',
    props<{ id: number }>()
);

export const deletedProduct = createAction(
    '[Products] Deleted product success',
    props<{ id: number }>()
);

export const deletedProductFailure = createAction(
    '[Products] Deleted product failure',
    props<{ error: any }>()
);

// // [**UPDATE Actions**]

export const updateProduct = createAction(
    '[Products] Update product',
    props<{ producto: CreateProductDto }>()
);

export const updatedProduct = createAction(
    '[Products] Updated product success',
    props<{ producto: Product }>()
)

export const updateProductFailure = createAction(
    '[Products] Update Product failure',
    props<{ error: any }>()
);

export const updateProductInstance = createAction(
    '[Products] Update instance'
);

// // [**UPDATE Stock Actions**]

export const updateProductStock = createAction(
    '[Products] Update product Stock',
    props<{ addStock: UpdateStockProductDto }>()
);

export const updatedProductStock = createAction(
    '[Products] Updated product Stock success',
    props<{ producto: Product }>()
)

export const updateProductStockFailure = createAction(
    '[Products] Update Product Stock failure',
    props<{ error: any }>()
);

export const updateProductStockInstance = createAction(
    '[Products] Update Stock instance'
);