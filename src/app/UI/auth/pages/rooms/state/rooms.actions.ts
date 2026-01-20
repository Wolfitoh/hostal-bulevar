import { createAction, props } from '@ngrx/store';
import { CreateRoomDto } from 'src/app/domain/models/dto/create-room.dto';
import { CreateUserDto } from 'src/app/domain/models/dto/create-user.dto';
import { Room } from 'src/app/domain/models/room';

// [**LOAD Actions**]

export const loadRooms = createAction(
    '[Rooms] Load list of rooms',
);

export const loadedRooms = createAction(
    '[Rooms] Loaded success',
    props<{ habitaciones: Room[] }>()
)

export const roomsNotFound = createAction(
    '[Rooms] Load rooms not found results',
    props<{ error: any }>()
);

export const openModal = createAction(
    '[Rooms] Open View Modal',
    props<{ habitacion: Room }>()
);

export const closeModal = createAction(
    '[Rooms] Close View Modal'
);

// [**CREATE Actions**]

export const createRoomInstance = createAction(
    '[Rooms] Create instance'
);

export const createRoom = createAction(
    '[Rooms] Create new room',
    props<{ habitacion: CreateRoomDto }>()
);

export const createdRoom = createAction(
    '[Rooms] Created room success',
    props<{ newRoom: Room }>()
)

export const createRoomFailure = createAction(
    '[Rooms] Create room failure',
    props<{ error: any }>()
);

// [**DELETE Actions**]

export const deleteRoom = createAction(
    '[Rooms] Delete room',
    props<{ id: number }>()
);

export const deletedRoom = createAction(
    '[Rooms] Deleted room success',
    props<{ id: number }>()
);

export const deletedRoomFailure = createAction(
    '[Rooms] Deleted room failure',
    props<{ error: any }>()
);

// // [**UPDATE Actions**]

export const updateRoom = createAction(
    '[Rooms] Update room',
    props<{ habitacion: CreateRoomDto }>()
);

export const updatedRoom = createAction(
    '[Rooms] Updated room success',
    props<{ habitacion: Room }>()
)

export const updateRoomFailure = createAction(
    '[Rooms] Update room failure',
    props<{ error: any }>()
);

export const updateRoomInstance = createAction(
    '[Rooms] Update instance'
);
