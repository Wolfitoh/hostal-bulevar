import { createSelector } from "@ngrx/store";
import { AuthState } from "./auth.state";
import { AppState } from "./auth.reducer";


export const selectAuthFeature = (state: AppState) => state.auth;

export const selectProducts = createSelector(
    selectAuthFeature,
    (state: AuthState) => state.products
);

export const selectProductLoadState = createSelector(
    selectAuthFeature,
    (state: AuthState) => state.load
);

export const selectOpenModal = createSelector(
    selectAuthFeature,
    (state: AuthState) => state.selected
);

export const selectProductDeleteState = createSelector(
    selectAuthFeature,
    (state: AuthState) => state.delete
);

export const selectProductCreateState = createSelector(
    selectAuthFeature,
    (state: AuthState) => state.create
);

export const selectProductUpdateState = createSelector(
    selectAuthFeature,
    (state: AuthState) => state.update
);

export const selectProductUpdateStockState = createSelector(
    selectAuthFeature,
    (state: AuthState) => state.updateStock
);

export const selectProductUpdateDoneState = createSelector(
    selectAuthFeature,
    (state: AuthState) => { state.update.done, state.selected }
);