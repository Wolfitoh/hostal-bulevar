import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { mergeMap, catchError, map } from 'rxjs/operators';
import { PaymentService } from 'src/app/infraestructure/services/payment.service';
import { RoomService } from 'src/app/infraestructure/services/room.service';
import { StayService } from 'src/app/infraestructure/services/stay.service';
import { emitAlert } from 'src/app/state/actions/ui.actions';
import * as staysActions from './stays.actions';


@Injectable()
export class StaysEffects {

    loadStays$ = createEffect(() => this.actions$.pipe(
        ofType(staysActions.loadStays),
        mergeMap(() => this.stayService.getStays()
            .pipe(
                mergeMap(stays => [
                    staysActions.loadedStays({ estancias: stays }),
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(staysActions.staysNotFound({ error: response.error.error }))
                }
                )
            ))
    )
    );

    createStay$ = createEffect(() => this.actions$.pipe(
        ofType(staysActions.createStay),
        mergeMap((params) => this.stayService.saveStay(params.estancia)
            .pipe(
                map(stay => staysActions.createdStay({ newStay: stay })),
                catchError((error: HttpErrorResponse) => {
                    if (error.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(staysActions.createStayFailure({ error: error.error.message }))
                })
            ))
    )
    );

    deleteStay$ = createEffect(() => this.actions$.pipe(
        ofType(staysActions.deleteStay),
        mergeMap((params) => this.stayService.deleteStay(params.id)
            .pipe(
                mergeMap(response => [
                    staysActions.deletedStay({ id: params.id }),
                    emitAlert({ alert: { tittle: "Correcto", message: "Eliminado correctamente", type: "success" } })
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(emitAlert({ alert: { tittle: "Error", message: "Algo salio mal", type: "error" } }),
                        staysActions.deletedStayFailure({ error: { errors: response.error.message, action: "delete" } })
                    )
                })
            ))
    )
    );

    updateRoom$ = createEffect(() => this.actions$.pipe(
        ofType(staysActions.updateStay),
        mergeMap((params) => this.stayService.updateStay(params.estancia)
            .pipe(
                mergeMap(stay => [
                    staysActions.updatedStay({ estancia: stay }),
                    emitAlert({ alert: { tittle: "Correcto", message: "Actualizado correctamente", type: "success" } }),
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(staysActions.updateStayFailure({ error: response.error.message }))
                })
            ))
    )
    );

    loadActiveRooms$ = createEffect(() => this.actions$.pipe(
        ofType(staysActions.loadActiveRooms),
        mergeMap(() => this.roomService.getRooms()
            .pipe(
                mergeMap(rooms => [
                    staysActions.loadedActiveRooms({ habitaciones: rooms }),
                ])
            ))
    )
    );

    loadTypesPayment$ = createEffect(() => this.actions$.pipe(
        ofType(staysActions.loadTypesPayment),
        mergeMap(() => this.paymentService.getTypesPayment()
            .pipe(
                mergeMap(tipespayment => [
                    staysActions.loadedTypesPayment({ tiposdepago: tipespayment }),
                ])
            ))
    )
    );

    payStay$ = createEffect(() => this.actions$.pipe(
        ofType(staysActions.payStay),
        mergeMap((params) => this.stayService.payStay(params.pago)
            .pipe(
                mergeMap(stay => [
                    staysActions.paidStay({ paidStay: stay }),
                    emitAlert({ alert: { tittle: "Correcto", message: "Pagado correctamente", type: "success" } }),
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(staysActions.paidStayFailure({ error: response.error.message }))
                })
            ))
    )
    );

    changeStateStay$ = createEffect(() => this.actions$.pipe(
        ofType(staysActions.changeStateStay),
        mergeMap((params) => this.stayService.changeStateStay(params.id)
            .pipe(
                mergeMap(stay => [
                    staysActions.changedStateStay({ changedStay: stay }),
                ]),
            ))
    )
    );

    constructor(
        private actions$: Actions,
        private stayService: StayService,
        private roomService: RoomService,
        private paymentService: PaymentService,
        public router: Router
    ) { }
}