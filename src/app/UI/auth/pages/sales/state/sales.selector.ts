import { createSelector } from "@ngrx/store";
import { AppState } from "./sales.reducer";
import { SaleState } from "./sales.state";


export const selectSalesFeature = (state: AppState) => state.ventas;

export const selectSales = createSelector(
    selectSalesFeature,
    (state: SaleState) => state.sales
);

export const selectSaleLoadState = createSelector(
    selectSalesFeature,
    (state: SaleState) => state.load
);

export const selectOpenModal = createSelector(
    selectSalesFeature,
    (state: SaleState) => state.selected
);

export const selectSaleDeleteState = createSelector(
    selectSalesFeature,
    (state: SaleState) => state.delete
);

export const selectSaleCreateState = createSelector(
    selectSalesFeature,
    (state: SaleState) => state.create
);

export const selectSaleUpdateState = createSelector(
    selectSalesFeature,
    (state: SaleState) => state.update
);

export const selectSaleUpdateDoneState = createSelector(
    selectSalesFeature,
    (state: SaleState) => { state.update.done, state.selected }
);

export const selectProducts = createSelector(
    selectSalesFeature,
    (state: SaleState) => state.products
);