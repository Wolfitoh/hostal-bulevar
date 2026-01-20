import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from "@angular/core";
import { of } from 'rxjs';
import { mergeMap, catchError, map } from 'rxjs/operators';
import { Actions, createEffect, ofType } from "@ngrx/effects";
import * as salesActions from './sales.actions';
import { emitAlert } from 'src/app/state/actions/ui.actions';
import { SaleService } from 'src/app/infraestructure/services/sales.service';
import { ProductService } from 'src/app/infraestructure/services/product.service';
import { Router } from '@angular/router';

@Injectable()
export class SalesEffects {

    loadSales$ = createEffect(() => this.actions$.pipe(
        ofType(salesActions.loadSales),
        mergeMap(() => this.saleService.getSales()
            .pipe(
                mergeMap(sales => [
                    salesActions.loadedSales({ ventas: sales }),
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(salesActions.salesNotFound({ error: response.error.error }))
                }
                )
            ))
    )
    );

    createSale$ = createEffect(() => this.actions$.pipe(
        ofType(salesActions.createSale),
        mergeMap((params) => this.saleService.saveSale(params.venta)
            .pipe(
                map(sale => salesActions.createdSale({ newSale: sale })),
                catchError((error: HttpErrorResponse) => {
                    if (error.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(salesActions.createSaleFailure({ error: error.error.message }))
                })
            ))
    )
    );

    deleteSale$ = createEffect(() => this.actions$.pipe(
        ofType(salesActions.deleteSale),
        mergeMap((params) => this.saleService.deleteSale(params.id)
            .pipe(
                mergeMap(response => [
                    salesActions.deletedSale({ id: params.id }),
                    emitAlert({ alert: { tittle: "Correcto", message: "Eliminado correctamente", type: "success" } })
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(emitAlert({ alert: { tittle: "Error", message: "Algo salio mal", type: "error" } }),
                        salesActions.deletedSaleFailure({ error: { errors: response.error.message, action: "delete" } })
                    )
                })
            ))
    )
    );

    updateSale$ = createEffect(() => this.actions$.pipe(
        ofType(salesActions.updateSale),
        mergeMap((params) => this.saleService.updateSale(params.venta)
            .pipe(
                mergeMap(sale => [
                    salesActions.updatedSale({ venta: sale }),
                    emitAlert({ alert: { tittle: "Correcto", message: "Actualizado correctamente", type: "success" } }),
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(salesActions.updateSaleFailure({ error: response.error.message }))
                })
            ))
    )
    );

    loadProductsForSale$ = createEffect(() => this.actions$.pipe(
        ofType(salesActions.loadProductsForSale),
        mergeMap(() => this.productService.getProducts()
            .pipe(
                mergeMap(productos => [
                    salesActions.loadedProductsForSale({ productos }),
                ])
            ))
    )
    );

    constructor(
        private actions$: Actions,
        private saleService: SaleService,
        private productService: ProductService,
        public router: Router
    ) { }
}