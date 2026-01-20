import { User } from "src/app/domain/models/user";
import { CRUDState } from "./crud.state";

export interface UserState {
    users: Array<User>;
    load: CRUDState;
    create: CRUDState;
    delete: CRUDState;
    update: CRUDState,
    selected: User | null;
}