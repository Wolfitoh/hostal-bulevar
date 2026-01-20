import { AuthResponse } from "src/app/domain/models/entities/utils/auth-response";
import { User } from "src/app/domain/models/user";
import { CRUDState } from "./crud.state";

export interface GlobalAuthState {
    login: CRUDState;
    user: AuthResponse | null;
}