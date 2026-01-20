import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from "@angular/core";
import { of } from 'rxjs';
import { mergeMap, catchError, map } from 'rxjs/operators';
import { Actions, createEffect, ofType } from "@ngrx/effects";
import * as authActions from './auth.actions';
import { ProductService } from 'src/app/infraestructure/services/product.service';
import { Router } from '@angular/router';
import { emitAlert } from 'src/app/state/actions/ui.actions';

@Injectable()
export class AuthEffects {
    loadProducts$ = createEffect(() => this.actions$.pipe(
        ofType(authActions.loadProducts),
        mergeMap(() => this.productService.getProducts()
            .pipe(
                mergeMap(productos => [
                    authActions.loadedProducts({ productos }),
                ])
            ))
    )
    );

    createProduct$ = createEffect(() => this.actions$.pipe(
        ofType(authActions.createProduct),
        mergeMap((params) => this.productService.saveProduct(params.producto)
            .pipe(
                map(product => authActions.createdProduct({ newProduct: product })),
                catchError((error: HttpErrorResponse) => {
                    if (error.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(authActions.createProductFailure({ error: error.error.message }))
                })
            ))
    )
    );

    deleteProduct$ = createEffect(() => this.actions$.pipe(
        ofType(authActions.deleteProduct),
        mergeMap((params) => this.productService.deleteProduct(params.id)
            .pipe(
                mergeMap(response => [
                    authActions.deletedProduct({ id: params.id }),
                    emitAlert({ alert: { tittle: "Correcto", message: "Eliminado correctamente", type: "success" } })
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }

                    return of(emitAlert({ alert: { tittle: "Error", message: "Algo salio mal", type: "error" } }),
                        authActions.deletedProductFailure({ error: { errors: response.error.message, action: "delete" } })
                    )
                })
            ))
    )
    );

    updateProduct$ = createEffect(() => this.actions$.pipe(
        ofType(authActions.updateProduct),
        mergeMap((params) => this.productService.updateProduct(params.producto)
            .pipe(
                mergeMap(product => [
                    authActions.updatedProduct({ producto: product }),
                    emitAlert({ alert: { tittle: "Correcto", message: "Actualizado correctamente", type: "success" } }),
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(authActions.updateProductFailure({ error: response.error.message }))
                })
            ))
    )
    );

    updateStockProduct$ = createEffect(() => this.actions$.pipe(
        ofType(authActions.updateProductStock),
        mergeMap((params) => this.productService.changeStock(params.addStock)
            .pipe(
                mergeMap(product => [
                    authActions.updatedProductStock({ producto: product }),
                    emitAlert({ alert: { tittle: "Correcto", message: "Actualizado correctamente", type: "success" } }),
                ]),
                catchError((response) => {
                    if (response.error.message == "Unauthorized") {
                        window.alert("Sesión expirada!");
                        localStorage.removeItem('access_token');
                        this.router.navigate([''])
                    }
                    return of(authActions.updateProductStockFailure({ error: response.error.message }))
                })
            ))
    )
    );



    constructor(
        private actions$: Actions,
        private productService: ProductService,
        public router: Router
    ) { }
}