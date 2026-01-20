import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { mergeMap, catchError, map } from 'rxjs/operators';
import { RoomService } from 'src/app/infraestructure/services/room.service';
import { emitAlert } from 'src/app/state/actions/ui.actions';
import * as roomsActions from './rooms.actions';



@Injectable()
export class RoomsEffects {

    loadRooms$ = createEffect(() => this.actions$.pipe(
        ofType(roomsActions.loadRooms),
        mergeMap(() => this.roomService.getRooms()
            .pipe(
                mergeMap(rooms => [
                    roomsActions.loadedRooms({ habitaciones: rooms }),
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(roomsActions.roomsNotFound({ error: response.error.error }))
                }
                )
            ))
    )
    );

    createRoom$ = createEffect(() => this.actions$.pipe(
        ofType(roomsActions.createRoom),
        mergeMap((params) => this.roomService.saveRoom(params.habitacion)
            .pipe(
                map(room => roomsActions.createdRoom({ newRoom: room })),
                catchError((error: HttpErrorResponse) => {
                    if (error.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(roomsActions.createRoomFailure({ error: error.error.message }))
                })
            ))
    )
    );

    deleteRoom$ = createEffect(() => this.actions$.pipe(
        ofType(roomsActions.deleteRoom),
        mergeMap((params) => this.roomService.deleteRoom(params.id)
            .pipe(
                mergeMap(response => [
                    roomsActions.deletedRoom({ id: params.id }),
                    emitAlert({ alert: { tittle: "Correcto", message: "Eliminado correctamente", type: "success" } })
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(emitAlert({ alert: { tittle: "Error", message: "Algo salio mal", type: "error" } }),
                        roomsActions.deletedRoomFailure({ error: { errors: response.error.message, action: "delete" } })
                    )
                })
            ))
    )
    );

    updateRoom$ = createEffect(() => this.actions$.pipe(
        ofType(roomsActions.updateRoom),
        mergeMap((params) => this.roomService.updateRoom(params.habitacion)
            .pipe(
                mergeMap(room => [
                    roomsActions.updatedRoom({ habitacion: room }),
                    emitAlert({ alert: { tittle: "Correcto", message: "Actualizado correctamente", type: "success" } }),
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(roomsActions.updateRoomFailure({ error: response.error.message }))
                })
            ))
    )
    );

    constructor(
        private actions$: Actions,
        private roomService: RoomService,
        public router: Router
    ) { }
}