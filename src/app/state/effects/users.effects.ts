import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { EMPTY, of } from 'rxjs';
import { map, mergeMap, catchError } from 'rxjs/operators';
import { UserService } from 'src/app/infraestructure/services/user.service';
import { emitAlert } from '../actions/ui.actions';
import * as usersActions from '../actions/users.actions';



@Injectable()
export class UsersEffects {

    loadUsers$ = createEffect(() => this.actions$.pipe(
        ofType(usersActions.loadUsers),
        mergeMap(() => this.usersService.getUsers()
            .pipe(
                mergeMap(users => [
                    usersActions.loadedUsers({ usuarios: users }),
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(usersActions.usersNotFound({ error: response.error.error }))
                }
                )
            ))
    )
    );

    createUser$ = createEffect(() => this.actions$.pipe(
        ofType(usersActions.createUser),
        mergeMap((params) => this.usersService.saveUser(params.usuario)
            .pipe(
                mergeMap(user => [
                    usersActions.createdUser({ newUsuario: user }),
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(usersActions.createUserFailure({ error: response.error.message }))
                })
            ))
    )
    );

    deleteUser$ = createEffect(() => this.actions$.pipe(
        ofType(usersActions.deleteUser),
        mergeMap((params) => this.usersService.deleteUser(params.id)
            .pipe(
                mergeMap(response => [
                    usersActions.deletedUser({ id: params.id }),
                    emitAlert({ alert: { tittle: "Correcto", message: "Eliminado correctamente", type: "success" } })
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(emitAlert({ alert: { tittle: "Error", message: "Algo salio mal", type: "error" } }),
                        usersActions.deletedUserFailure({ error: { errors: response.error.message, action: "delete" } })
                    )
                })
            ))
    )
    );

    updateUser$ = createEffect(() => this.actions$.pipe(
        ofType(usersActions.updateUser),
        mergeMap((params) => this.usersService.updateUser(params.usuario)
            .pipe(
                mergeMap(user => [
                    usersActions.updatedUser({ usuario: user }),
                    emitAlert({ alert: { tittle: "Correcto", message: "Actualizado correctamente", type: "success" } }),
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(usersActions.updateUserFailure({ error: response.error.message }))
                })
            ))
    )
    );

    // createUser$ = createEffect(() => this.actions$.pipe(
    //     ofType(usersActions.createUser),
    //     mergeMap((params) => this.usersService.saveUser(params.usuario)
    //         .pipe(
    //             map(user => usersActions.createdUser({ newUsuario: user })),
    //             catchError((error: HttpErrorResponse) => {
    //                 return of(usersActions.createUserFailure({ error: error.error.message }))
    //             })
    //         ))
    // )
    // );

    constructor(
        private actions$: Actions,
        private usersService: UserService,
        public router: Router
    ) { }
}