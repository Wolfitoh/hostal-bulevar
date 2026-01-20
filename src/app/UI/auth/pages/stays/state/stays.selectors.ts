import { createSelector } from "@ngrx/store";
import { AppState } from "./stays.reducers";
import { StayState } from "./stays.state";


export const selectStaysFeature = (state: AppState) => state.estancias;

export const selectStays = createSelector(
    selectStaysFeature,
    (state: StayState) => state.stays
);

export const selectStayLoadState = createSelector(
    selectStaysFeature,
    (state: StayState) => state.load
);

export const selectOpenModal = createSelector(
    selectStaysFeature,
    (state: StayState) => state.selected
);

export const selectStayDeleteState = createSelector(
    selectStaysFeature,
    (state: StayState) => state.delete
);

export const selectStayCreateState = createSelector(
    selectStaysFeature,
    (state: StayState) => state.create
);

export const selectStayUpdateState = createSelector(
    selectStaysFeature,
    (state: StayState) => state.update
);

export const selectStayUpdateDoneState = createSelector(
    selectStaysFeature,
    (state: StayState) => { state.update.done, state.selected }
);

export const selectActiveRooms = createSelector(
    selectStaysFeature,
    (state: StayState) => state.activeRooms
);

export const selectTypesPayment = createSelector(
    selectStaysFeature,
    (state: StayState) => state.typesPayment
);

export const selectStayPayStayState = createSelector(
    selectStaysFeature,
    (state: StayState) => state.pay
);

