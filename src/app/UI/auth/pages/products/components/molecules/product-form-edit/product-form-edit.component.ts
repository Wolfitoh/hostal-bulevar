import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormGroupDirective, NgForm, Validators } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { Product } from 'src/app/domain/models/product';
import { CreateProductDto } from 'src/app/domain/models/dto/create-product.dto';
import { closeModal, updateProduct } from 'src/app/UI/auth/state/auth.actions';
import { AppState } from 'src/app/UI/auth/state/auth.reducer';
import { selectOpenModal, selectProductUpdateState } from 'src/app/UI/auth/state/auth.selector';

/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}
@Component({
  selector: 'app-product-form-edit',
  templateUrl: './product-form-edit.component.html',
  styleUrls: ['./product-form-edit.component.css']
})
export class ProductFormEditComponent implements OnInit {

  @ViewChild('modal') modal: ElementRef
  showModal: boolean = false; //propiedad que abre/cierra el modal de modificar

  productEdit: Product = { id: 0, name: '', description: '', price: 0, stock: 0 }; //Datos de usuario a modificar

  productForm: FormGroup; //Grupo de campos de form

  updating$: boolean;
  error$: any;

  matcher = new MyErrorStateMatcher();

  constructor(public fb: FormBuilder,
    private store: Store<AppState>,
    private _snackBar: MatSnackBar) { }

  ngOnInit() {
    this.store.select(selectOpenModal).subscribe((selected) => {
      if (selected != null) {
        this.productEdit = selected;
        this.productForm = this.fb.group({
          id: [this.productEdit.id, [Validators.required]],
          name: [this.productEdit.name, [Validators.required, Validators.minLength(3), Validators.maxLength(60)]],
          description: [this.productEdit.description, [Validators.maxLength(300)]],
          price: [this.productEdit.price, [Validators.required, Validators.pattern(/^[0-9]+([,.][0-9]+)?$/)]],
          stock: [this.productEdit.stock, [Validators.required]],
        });
        this.showModal = true;
      } else {
        this.showModal = false;
      }
    })

    this.store.select(selectProductUpdateState).subscribe(({ errors, loading, done }) => {
      this.updating$ = loading;
      this.error$ = errors;

      if (done) {
        this._snackBar.open("Modificado correctamente", "Correcto", {
          duration: 4000,
          horizontalPosition: 'right',
          verticalPosition: 'top',
          panelClass: ['success-alert']
        });
        this.toggleModal()
      }
    })
  }

  onSubmit(formDirective: FormGroupDirective) {
    const producto: CreateProductDto = {
      id: this.productForm.value.id,
      name: this.productForm.value.name,
      description: this.productForm.value.description,
      price: this.productForm.value.price,
      stock: this.productForm.value.stock,
    };
    this.store.dispatch(updateProduct({ producto }));
  }

  toggleModal() {
    this.modal.nativeElement.classList.add('animate__animated', 'animate__bounceOut', 'animate__faster');
    setTimeout(() => {
      this.showModal = false;
      this.store.dispatch(closeModal());
    }, 500);
  }

}
