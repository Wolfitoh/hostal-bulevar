import { createReducer, on } from "@ngrx/store";
import { SaleState } from "./sales.state";
import * as salesActions from './sales.actions';
import { AppState as State } from '../../../../../state/app.state';
import { Sale } from "src/app/domain/models/sale";

export const initialState: SaleState = {
    load: {
        loading: false,
        errors: null,
        done: false,
    },
    create: {
        loading: false,
        errors: null,
        done: false,
    },
    delete: {
        loading: false,
        errors: null,
        done: false,
    },
    update: {
        loading: false,
        errors: null,
        done: false,
    },
    selected: null,
    sales: [],
    products: [],
};

export interface AppState extends State {
    ventas: SaleState;
}

export const salesReducer = createReducer(
    initialState,
    // [**LOAD Reducer**]
    on(salesActions.loadSales, state => {
        return {
            ...state,
            load: { loading: true, errors: null, done: false }
        }
    }),
    on(salesActions.loadedSales, (state, { ventas }) => {
        return {
            ...state,
            load: { loading: false, errors: null, done: true },
            sales: [...ventas]
        }
    }),
    on(salesActions.salesNotFound, (state, { error }) => {
        return {
            ...state,
            load: { loading: false, errors: error, done: false },
        }
    }),
    // [**View Modal Reducer**]
    on(salesActions.openModal, (state, { venta }) => {
        return {
            ...state,
            selected: venta,
        }
    }),
    on(salesActions.closeModal, (state) => {
        return {
            ...state,
            selected: null,
            update: { loading: false, errors: null, done: false }
        }
    }),
    // // [**CREATE Reducer**]
    on(salesActions.createSaleInstance, state => {
        return {
            ...state,
            create: { loading: false, errors: null, done: false },
        }
    }),
    on(salesActions.createSale, state => {
        return {
            ...state,
            create: { loading: true, errors: null, done: false },
        }
    }),
    on(salesActions.createdSale, (state, { newSale }) => {
        return {
            ...state,
            sales: [newSale, ...state.sales],
            create: { loading: false, errors: null, done: true },
            load: { loading: false, errors: null, done: false },
        }
    }),
    on(salesActions.createSaleFailure, (state, { error }) => {
        return {
            ...state,
            create: { loading: false, errors: error, done: false },
        }
    }),
    // [**DELETE Reducer**]
    on(salesActions.deleteSale, state => {
        return {
            ...state,
            delete: { loading: true, errors: null, done: false },
        }
    }),
    on(salesActions.deletedSale, (state, { id }) => {

        const sales: Array<Sale> = state.sales.filter(h => h.id !== id);

        if (sales.length == 0) {
            return {
                ...state,
                selected: null,
                delete: { loading: false, errors: null, done: true },
                load: { loading: false, errors: ["No hay datos para mostrar"], done: false },
                sales,
            }
        }

        return {
            ...state,
            selected: null,
            delete: { loading: false, errors: null, done: true },
            sales,
        }
    }),
    on(salesActions.deletedSaleFailure, (state, { error }) => {
        return {
            ...state,
            delete: { loading: false, errors: error, done: false },
        }
    }),
    // // [**UPDATE Reducer**]
    on(salesActions.updateSaleInstance, state => {
        return {
            ...state,
            update: { loading: false, errors: null, done: false },
        }
    }),
    on(salesActions.updateSale, state => {
        return {
            ...state,
            update: { loading: true, errors: null, done: false },
        }
    }),
    on(salesActions.updatedSale, (state, { venta }) => {

        const index = state.sales.findIndex(h => h.id === venta.id);
        if (index >= 0) {
            const sales = [
                ...state.sales.slice(0, index),
                venta,
                ...state.sales.slice(index + 1)
            ];
            return {
                ...state,
                sales,
                selected: venta,
                update: { loading: false, errors: null, done: true },
            };
        }
        return {
            ...state,
            selected: venta,
            update: { loading: false, errors: null, done: false },
        };
    }),
    on(salesActions.updateSaleFailure, (state, { error }) => {
        return {
            ...state,
            update: { loading: false, errors: error, done: false },
        }
    }),
    // [**LOAD Reducer**]
    on(salesActions.loadProductsForSale, state => {
        return {
            ...state,
        }
    }),
    on(salesActions.loadedProductsForSale, (state, { productos }) => {
        return {
            ...state,
            products: [...productos]
        }
    }),
);