import { createReducer, on } from '@ngrx/store';
import { AppState as State } from '../../../../../state/app.state';
import { StayState } from './stays.state';
import * as staysActions from './stays.actions';
import { Stay } from 'src/app/domain/models/stay';
import { Room } from 'src/app/domain/models/room';

export const initialState: StayState = {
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
    pay: {
        loading: false,
        errors: null,
        done: false,
    },
    typesPayment: [],
    activeRooms: [],
    selected: null,
    stays: [],
};

export interface AppState extends State {
    estancias: StayState;
}

export const staysReducer = createReducer(
    initialState,
    // [**LOAD Reducer**]
    on(staysActions.loadStays, state => {
        return {
            ...state,
            load: { loading: true, errors: null, done: false }
        }
    }),
    on(staysActions.loadedStays, (state, { estancias }) => {
        return {
            ...state,
            load: { loading: false, errors: null, done: true },
            stays: [...estancias]
        }
    }),
    on(staysActions.staysNotFound, (state, { error }) => {
        return {
            ...state,
            load: { loading: false, errors: error, done: false },
        }
    }),
    // [**View Modal Reducer**]
    on(staysActions.openModal, (state, { estancia }) => {
        return {
            ...state,
            selected: estancia,
        }
    }),
    on(staysActions.closeModal, (state) => {
        return {
            ...state,
            selected: null,
            //update: { loading: false, errors: null, done: false }
        }
    }),
    // // [**CREATE Reducer**]
    on(staysActions.createStayInstance, state => {
        return {
            ...state,
            create: { loading: false, errors: null, done: false },
        }
    }),
    on(staysActions.createStay, state => {
        return {
            ...state,
            create: { loading: true, errors: null, done: false },
        }
    }),
    on(staysActions.createdStay, (state, { newStay }) => {
        // const activeRooms: Array<Room> = state.activeRooms.filter(h => h.id !== newStay.room.id);
        return {
            ...state,
            stays: [newStay, ...state.stays],
            create: { loading: false, errors: null, done: true },
            load: { loading: false, errors: null, done: false },
            // activeRooms,
        }
    }),
    on(staysActions.createStayFailure, (state, { error }) => {
        return {
            ...state,
            create: { loading: false, errors: error, done: false },
        }
    }),
    // [**DELETE Reducer**]
    on(staysActions.deleteStay, state => {
        return {
            ...state,
            delete: { loading: true, errors: null, done: false },
        }
    }),
    on(staysActions.deletedStay, (state, { id }) => {

        const stays: Array<Stay> = state.stays.filter(h => h.id !== id);

        if (stays.length == 0) {
            return {
                ...state,
                selected: null,
                delete: { loading: false, errors: null, done: true },
                load: { loading: false, errors: ["No hay datos para mostrar"], done: false },
                stays,
            }
        }

        return {
            ...state,
            selected: null,
            delete: { loading: false, errors: null, done: true },
            stays,
        }
    }),
    on(staysActions.deletedStayFailure, (state, { error }) => {
        return {
            ...state,
            delete: { loading: false, errors: error, done: false },
        }
    }),
    // // [**UPDATE Reducer**]
    on(staysActions.updateStayInstance, state => {
        return {
            ...state,
            update: { loading: false, errors: null, done: false },
        }
    }),
    on(staysActions.updateStay, state => {
        return {
            ...state,
            update: { loading: true, errors: null, done: false },
        }
    }),
    on(staysActions.updatedStay, (state, { estancia }) => {

        const index = state.stays.findIndex(h => h.id === estancia.id);
        if (index >= 0) {
            const stays = [
                ...state.stays.slice(0, index),
                estancia,
                ...state.stays.slice(index + 1)
            ];
            return {
                ...state,
                stays,
                selected: estancia,
                update: { loading: false, errors: null, done: true },
            };
        }
        return {
            ...state,
            selected: estancia,
            update: { loading: false, errors: null, done: false },
        };
    }),
    on(staysActions.updateStayFailure, (state, { error }) => {
        return {
            ...state,
            update: { loading: false, errors: error, done: false },
        }
    }),
    // [**LOAD Active Rooms**]
    on(staysActions.loadActiveRooms, state => {
        return {
            ...state,
        }
    }),
    on(staysActions.loadedActiveRooms, (state, { habitaciones }) => {
        return {
            ...state,
            activeRooms: [...habitaciones]
        }
    }),

    // [**List Type Payment Reducer**]
    on(staysActions.loadStays, state => {
        return {
            ...state
        }
    }),
    on(staysActions.loadedTypesPayment, (state, { tiposdepago }) => {
        return {
            ...state,
            typesPayment: [...tiposdepago]
        }
    }),

    // [**Pay Stay Reducer**]
    on(staysActions.payStayInstance, state => {
        return {
            ...state,
            pay: { loading: false, errors: null, done: false },
        }
    }),
    on(staysActions.payStay, (state) => {
        return {
            ...state,
            pay: { loading: true, errors: null, done: false },
        }
    }),

    on(staysActions.paidStay, (state, { paidStay }) => {
        const index = state.stays.findIndex(h => h.id === paidStay.id);
        if (index >= 0) {
            const stays = [
                ...state.stays.slice(0, index),
                paidStay,
                ...state.stays.slice(index + 1)
            ];
            return {
                ...state,
                stays,
                pay: { loading: false, errors: null, done: true },
            };
        }
        return {
            ...state,
            pay: { loading: false, errors: null, done: false },
        };
    }),

    on(staysActions.paidStayFailure, (state, { error }) => {
        return {
            ...state,
            pay: { loading: false, errors: error, done: false },
        }
    }),

    // // [**Change State Stay Reducer**]
    on(staysActions.changedStateStay, (state, { changedStay }) => {
        const index = state.stays.findIndex(h => h.id === changedStay.id);
        if (index >= 0) {
            let stays = [
                ...state.stays.slice(0, index),
                changedStay,
                ...state.stays.slice(index + 1)
            ];
            return {
                ...state,
                stays,
            };
        }
        return {
            ...state,
        };
    }),

);