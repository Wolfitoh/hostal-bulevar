import { createAction, props } from "@ngrx/store";
import { LoginDto } from "src/app/domain/models/dto/login.dto";
import { AuthResponse } from "src/app/domain/models/entities/utils/auth-response";


// [**Global AUTH Login Actions**]
export const login = createAction(
    '[Global Auth] Log in',
    props<{ dto: LoginDto }>()
);

export const loggedIn = createAction(
    '[Global Auth] Log in success',
    props<{ user: AuthResponse }>()
)

export const loggedInFailure = createAction(
    '[Global Auth] Log in failure',
    props<{ error: any }>()
);

// [**AUTH Log out Actions**]
export const logout = createAction(
    '[Global Auth] Log out',
);
