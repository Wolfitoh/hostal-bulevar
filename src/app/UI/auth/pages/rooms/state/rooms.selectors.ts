import { createSelector } from "@ngrx/store";
import { RoomState } from "./room.state";
import { AppState } from "./rooms.reducers";

export const selectRoomsFeature = (state: AppState) => state.habitaciones;

export const selectRooms = createSelector(
    selectRoomsFeature,
    (state: RoomState) => state.rooms
);

export const selectRoomLoadState = createSelector(
    selectRoomsFeature,
    (state: RoomState) => state.load
);

export const selectOpenModal = createSelector(
    selectRoomsFeature,
    (state: RoomState) => state.selected
);

export const selectRoomDeleteState = createSelector(
    selectRoomsFeature,
    (state: RoomState) => state.delete
);

export const selectRoomCreateState = createSelector(
    selectRoomsFeature,
    (state: RoomState) => state.create
);

export const selectRoomUpdateState = createSelector(
    selectRoomsFeature,
    (state: RoomState) => state.update
);

export const selectRoomUpdateDoneState = createSelector(
    selectRoomsFeature,
    (state: RoomState) => { state.update.done, state.selected }
);
