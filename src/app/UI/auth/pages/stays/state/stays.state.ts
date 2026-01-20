import { Room } from "src/app/domain/models/room";
import { Stay } from "src/app/domain/models/stay";
import { TypePayment } from "src/app/domain/models/type-payment";
import { CRUDState } from "src/app/state/models/crud.state";


export interface StayState {
    stays: Array<Stay>;
    activeRooms: Array<Room>;
    typesPayment: Array<TypePayment>;
    load: CRUDState;
    delete: CRUDState;
    selected: Stay | null;
    create: CRUDState;
    update: CRUDState;
    pay: CRUDState;
}