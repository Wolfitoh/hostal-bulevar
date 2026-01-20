import { createReducer, on } from '@ngrx/store';
import * as roomsActions from './rooms.actions';
import { AppState as State } from '../../../../../state/app.state';
import { User } from 'src/app/domain/models/user';
import { RoomState } from './room.state';
import { Room } from 'src/app/domain/models/room';

export const initialState: RoomState = {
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
    rooms: [],
};

export interface AppState extends State {
    habitaciones: RoomState;
}

export const roomsReducer = createReducer(
    initialState,
    // [**LOAD Reducer**]
    on(roomsActions.loadRooms, state => {
        return {
            ...state,
            load: { loading: true, errors: null, done: false }
        }
    }),
    on(roomsActions.loadedRooms, (state, { habitaciones }) => {
        return {
            ...state,
            load: { loading: false, errors: null, done: true },
            rooms: [...habitaciones]
        }
    }),
    on(roomsActions.roomsNotFound, (state, { error }) => {
        return {
            ...state,
            load: { loading: false, errors: error, done: false },
        }
    }),
    // [**View Modal Reducer**]
    on(roomsActions.openModal, (state, { habitacion }) => {
        return {
            ...state,
            selected: habitacion,
        }
    }),
    on(roomsActions.closeModal, (state) => {
        return {
            ...state,
            selected: null,
            //update: { loading: false, errors: null, done: false }
        }
    }),
    // [**CREATE Reducer**]
    on(roomsActions.createRoomInstance, state => {
        return {
            ...state,
            create: { loading: false, errors: null, done: false },
        }
    }),
    on(roomsActions.createRoom, state => {
        return {
            ...state,
            create: { loading: true, errors: null, done: false },
        }
    }),
    on(roomsActions.createdRoom, (state, { newRoom }) => {
        return {
            ...state,
            rooms: [...state.rooms, newRoom],
            create: { loading: false, errors: null, done: true },
            load: { loading: false, errors: null, done: false },
        }
    }),
    on(roomsActions.createRoomFailure, (state, { error }) => {
        return {
            ...state,
            create: { loading: false, errors: error, done: false },
        }
    }),
    // [**DELETE Reducer**]
    on(roomsActions.deleteRoom, state => {
        return {
            ...state,
            delete: { loading: true, errors: null, done: false },
        }
    }),
    on(roomsActions.deletedRoom, (state, { id }) => {

        const rooms: Array<Room> = state.rooms.filter(h => h.id !== id);

        if (rooms.length == 0) {
            return {
                ...state,
                selected: null,
                delete: { loading: false, errors: null, done: true },
                load: { loading: false, errors: ["No hay datos para mostrar"], done: false },
                rooms,
            }
        }

        return {
            ...state,
            selected: null,
            delete: { loading: false, errors: null, done: true },
            rooms,
        }
    }),
    on(roomsActions.deletedRoomFailure, (state, { error }) => {
        return {
            ...state,
            delete: { loading: false, errors: error, done: false },
        }
    }),
    // // [**UPDATE Reducer**]
    on(roomsActions.updateRoomInstance, state => {
        return {
            ...state,
            update: { loading: false, errors: null, done: false },
        }
    }),
    on(roomsActions.updateRoom, state => {
        return {
            ...state,
            update: { loading: true, errors: null, done: false },
        }
    }),
    on(roomsActions.updatedRoom, (state, { habitacion }) => {

        const index = state.rooms.findIndex(h => h.id === habitacion.id);
        if (index >= 0) {
            const rooms = [
                ...state.rooms.slice(0, index),
                habitacion,
                ...state.rooms.slice(index + 1)
            ];
            return {
                ...state,
                rooms,
                selected: habitacion,
                update: { loading: false, errors: null, done: true },
            };
        }
        return {
            ...state,
            selected: habitacion,
            update: { loading: false, errors: null, done: false },
        };
    }),
    on(roomsActions.updateRoomFailure, (state, { error }) => {
        return {
            ...state,
            update: { loading: false, errors: error, done: false },
        }
    }),
);