import { createReducer, on } from "@ngrx/store";
import { AuthState } from "./auth.state";
import * as authActions from './auth.actions';
import { AppState as State } from '../../../state/app.state';
import { Sale } from "src/app/domain/models/sale";
import { Product } from "src/app/domain/models/product";

export const initialState: AuthState = {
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
    updateStock: {
        loading: false,
        errors: null,
        done: false,
    },
    selected: null,
    products: [],
};

export interface AppState extends State {
    auth: AuthState;
}

export const authReducer = createReducer(
    initialState,
    // [**LOAD Reducer**]
    on(authActions.loadProducts, state => {
        return {
            ...state,
            load: { loading: true, errors: null, done: false },
        }
    }),
    on(authActions.loadedProducts, (state, { productos }) => {
        return {
            ...state,
            products: [...productos],
            load: { loading: false, errors: null, done: true },
        }
    }),
    on(authActions.productsNotFound, (state, { error }) => {
        return {
            ...state,
            load: { loading: false, errors: error, done: false },
        }
    }),
    // [**View Modal Reducer**]
    on(authActions.openModal, (state, { producto }) => {
        return {
            ...state,
            selected: producto,
        }
    }),
    on(authActions.closeModal, (state) => {
        return {
            ...state,
            selected: null,
            update: { loading: false, errors: null, done: false }
        }
    }),
    // // [**CREATE Reducer**]
    on(authActions.createProductInstance, state => {
        return {
            ...state,
            create: { loading: false, errors: null, done: false },
        }
    }),
    on(authActions.createProduct, state => {
        return {
            ...state,
            create: { loading: true, errors: null, done: false },
        }
    }),
    on(authActions.createdProduct, (state, { newProduct }) => {
        return {
            ...state,
            products: [...state.products, newProduct],
            create: { loading: false, errors: null, done: true },
            load: { loading: false, errors: null, done: false },
        }
    }),
    on(authActions.createProductFailure, (state, { error }) => {
        return {
            ...state,
            create: { loading: false, errors: error, done: false },
        }
    }),
    // [**DELETE Reducer**]
    on(authActions.deleteProduct, state => {
        return {
            ...state,
            delete: { loading: true, errors: null, done: false },
        }
    }),
    on(authActions.deletedProduct, (state, { id }) => {

        const products: Array<Product> = state.products.filter(h => h.id !== id);

        if (products.length == 0) {
            return {
                ...state,
                selected: null,
                delete: { loading: false, errors: null, done: true },
                load: { loading: false, errors: ["No hay datos para mostrar"], done: false },
                products,
            }
        }

        return {
            ...state,
            selected: null,
            delete: { loading: false, errors: null, done: true },
            products,
        }
    }),
    on(authActions.deletedProductFailure, (state, { error }) => {
        return {
            ...state,
            delete: { loading: false, errors: error, done: false },
        }
    }),
    // // [**UPDATE Reducer**]
    on(authActions.updateProductInstance, state => {
        return {
            ...state,
            update: { loading: false, errors: null, done: false },
        }
    }),
    on(authActions.updateProduct, state => {
        return {
            ...state,
            update: { loading: true, errors: null, done: false },
        }
    }),
    on(authActions.updatedProduct, (state, { producto }) => {

        const index = state.products.findIndex(h => h.id === producto.id);
        if (index >= 0) {
            const products = [
                ...state.products.slice(0, index),
                producto,
                ...state.products.slice(index + 1)
            ];
            return {
                ...state,
                products,
                selected: producto,
                update: { loading: false, errors: null, done: true },
            };
        }
        return {
            ...state,
            selected: producto,
            update: { loading: false, errors: null, done: false },
        };
    }),
    on(authActions.updateProductFailure, (state, { error }) => {
        return {
            ...state,
            update: { loading: false, errors: error, done: false },
        }
    }),

    // // [**UPDATE product stock Reducer**]
    on(authActions.updateProductStockInstance, state => {
        return {
            ...state,
            updateStock: { loading: false, errors: null, done: false },
        }
    }),
    on(authActions.updateProductStock, state => {
        return {
            ...state,
            updateStock: { loading: true, errors: null, done: false },
        }
    }),
    on(authActions.updatedProductStock, (state, { producto }) => {

        const index = state.products.findIndex(h => h.id === producto.id);
        if (index >= 0) {
            const products = [
                ...state.products.slice(0, index),
                producto,
                ...state.products.slice(index + 1)
            ];
            return {
                ...state,
                products,
                updateStock: { loading: false, errors: null, done: true },
            };
        }
        return {
            ...state,
            updateStock: { loading: false, errors: null, done: false },
        };
    }),
    on(authActions.updateProductStockFailure, (state, { error }) => {
        return {
            ...state,
            updateStock: { loading: false, errors: error, done: false },
        }
    }),
);