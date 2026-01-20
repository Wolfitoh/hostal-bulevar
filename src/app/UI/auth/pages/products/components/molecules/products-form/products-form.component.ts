import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormGroupDirective, NgForm, Validators } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { CreateProductDto } from 'src/app/domain/models/dto/create-product.dto';

import { AppState } from '../../../../../state/auth.reducer';
import { selectProductCreateState } from 'src/app/UI/auth/state/auth.selector';
import { createProduct } from 'src/app/UI/auth/state/auth.actions';

/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

@Component({
  selector: 'app-products-form',
  templateUrl: './products-form.component.html',
  styleUrls: ['./products-form.component.css']
})
export class ProductsFormComponent implements OnInit {
  @ViewChild('formDirective') formDirective: FormGroupDirective

  productForm: FormGroup;

  creating$: boolean;
  error$: any;

  matcher = new MyErrorStateMatcher();

  constructor(
    public fb: FormBuilder,
    private store: Store<AppState>,
    private _snackBar: MatSnackBar,
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(60)]],
      description: ['', [Validators.maxLength(300)]],
      price: ['', [Validators.required]],
      stock: ['', [Validators.required]],
    });
  }

  ngOnInit() {
    this.store.select(selectProductCreateState).subscribe(({ errors, loading, done }) => {
      this.error$ = errors != null ? errors : null;
      this.creating$ = loading;

      if (done) {
        this._snackBar.open("Registrado Correctamente", "Correcto", {
          duration: 4000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          panelClass: ['success-alert']
        });
        this.productForm.reset();
        this.formDirective.resetForm();
      }
    })
  }

  onSubmit(formDirective: FormGroupDirective) {
    const producto: CreateProductDto = {
      name: this.productForm.value.name,
      price: this.productForm.value.price,
      stock: this.productForm.value.stock,
    };
    if (this.productForm.value.description) producto.description = this.productForm.value.description;

    this.store.dispatch(createProduct({ producto }));
  }

}
