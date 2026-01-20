import { createAction, props } from '@ngrx/store';
import { CreateStayDto } from 'src/app/domain/models/dto/create-stay-dto';
import { PayStayDto } from 'src/app/domain/models/dto/pay-stay.dto';
import { UpdateStayDto } from 'src/app/domain/models/dto/update-stay.dto';
import { Room } from 'src/app/domain/models/room';
import { Stay } from 'src/app/domain/models/stay';
import { TypePayment } from 'src/app/domain/models/type-payment';

// [**LOAD Actions**]

export const loadStays = createAction(
    '[Stays] Load list of stays',
);

export const loadedStays = createAction(
    '[Stays] Loaded success',
    props<{ estancias: Stay[] }>()
)

export const staysNotFound = createAction(
    '[Stays] Load stays not found results',
    props<{ error: any }>()
);

export const openModal = createAction(
    '[Stays] Open View Modal',
    props<{ estancia: Stay }>()
);

export const closeModal = createAction(
    '[Stays] Close View Modal'
);

// // [**CREATE Actions**]

export const createStayInstance = createAction(
    '[Stays] Create instance'
);

export const createStay = createAction(
    '[Stays] Create new Stay',
    props<{ estancia: CreateStayDto }>()
);

export const createdStay = createAction(
    '[Stays] Created Stay success',
    props<{ newStay: Stay }>()
)

export const createStayFailure = createAction(
    '[Stays] Create Stay failure',
    props<{ error: any }>()
);

// // [**DELETE Actions**]

export const deleteStay = createAction(
    '[Stays] Delete stay',
    props<{ id: number }>()
);

export const deletedStay = createAction(
    '[Stays] Deleted stay success',
    props<{ id: number }>()
);

export const deletedStayFailure = createAction(
    '[Stays] Deleted stay failure',
    props<{ error: any }>()
);

// // [**UPDATE Actions**]

export const updateStay = createAction(
    '[Stays] Update stay',
    props<{ estancia: UpdateStayDto }>()
);

export const updatedStay = createAction(
    '[Stays] Updated stay success',
    props<{ estancia: Stay }>()
)

export const updateStayFailure = createAction(
    '[Stays] Update stay failure',
    props<{ error: any }>()
);

export const updateStayInstance = createAction(
    '[Stays] Update instance'
);

// [**LOAD Active Rooms**]

export const loadActiveRooms = createAction(
    '[Stays] Load list of active rooms',
);

export const loadedActiveRooms = createAction(
    '[Stays] Loaded active rooms',
    props<{ habitaciones: Room[] }>()
)

// [**List Types of Payment**]

export const loadTypesPayment = createAction(
    '[Payment] Load list of type payments',
);

export const loadedTypesPayment = createAction(
    '[Payment] Loaded list of type payments success',
    props<{ tiposdepago: TypePayment[] }>()
)

// [**Pay Stay**]
export const payStayInstance = createAction(
    '[Payment] Pay instance'
);

export const payStay = createAction(
    '[Payment] Pay stay',
    props<{ pago: PayStayDto }>()
);

export const paidStay = createAction(
    '[Payment] Paid stay success',
    props<{ paidStay: Stay }>()
)

export const paidStayFailure = createAction(
    '[Payment] Paid Stay failure',
    props<{ error: any }>()
);

// [**Change State Stay**]
export const changeStateStay = createAction(
    '[Payment] Change state stay',
    props<{ id: number }>()
);

export const changedStateStay = createAction(
    '[Payment] Changed state stay success',
    props<{ changedStay: Stay }>()
)

