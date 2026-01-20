import { Room } from "src/app/domain/models/room";
import { CRUDState } from "src/app/state/models/crud.state";


export interface RoomState {
    rooms: Array<Room>;
    load: CRUDState;
    delete: CRUDState;
    selected: Room | null;
    create: CRUDState;
    update: CRUDState;
}