import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormGroupDirective, UntypedFormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { UpdateStockProductDto } from 'src/app/domain/models/dto/update-stock-product.dto';
import { MyErrorStateMatcher } from 'src/app/domain/models/entities/utils/error-state-matcher';
import { Product } from 'src/app/domain/models/product';
import { updateProductStock, updateProductStockInstance } from 'src/app/UI/auth/state/auth.actions';
import { AppState } from 'src/app/UI/auth/state/auth.reducer';
import { selectProductUpdateStockState } from 'src/app/UI/auth/state/auth.selector';

@Component({
  selector: 'app-product-update-stock',
  templateUrl: './product-update-stock.component.html',
  styleUrls: ['./product-update-stock.component.css']
})
export class ProductUpdateStockComponent implements OnInit {

  @ViewChild('formDirective') formDirective: FormGroupDirective

  productStockForm: FormGroup;

  error$: any;

  matcher = new MyErrorStateMatcher();

  amount: number;
  stayID: number;

  updating$: boolean;

  constructor(
    public dialogRef: MatDialogRef<ProductUpdateStockComponent>,
    public fb: UntypedFormBuilder,
    private store: Store<AppState>,
    private _snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public product: Product,
  ) {
    this.productStockForm = this.fb.group({
      id: [this.product.id, [Validators.required]],
      addStock: ['', [Validators.required]],
    });
  }

  ngOnInit() {
    this.store.select(selectProductUpdateStockState).subscribe(({ errors, loading, done }) => {
      this.error$ = errors != null ? errors : null;
      this.updating$ = loading;

      if (done) {
        this._snackBar.open("Actualizado Correctamente", "Correcto", {
          duration: 4000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          panelClass: ['success-alert']
        });
        this.productStockForm.reset();
        this.formDirective.resetForm();
        this.store.dispatch(updateProductStockInstance());
        this.dialogRef.close();
      }
    })
  }

  onSubmit(formDirective: FormGroupDirective) {
    const addStock: UpdateStockProductDto = {
      id: this.productStockForm.value.id,
      addStock: this.productStockForm.value.addStock,
    };

    this.store.dispatch(updateProductStock({ addStock }));
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

}
