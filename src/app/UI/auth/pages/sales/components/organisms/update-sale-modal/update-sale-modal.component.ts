import { Component, Inject, Input, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormGroupDirective, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSelect } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { Observable, ReplaySubject, Subject, Subscription, take, takeUntil } from 'rxjs';
import { UpdateSaleDto } from 'src/app/domain/models/dto/update-sale.dto';
import { Iproduct } from 'src/app/domain/models/entities/iproduct';
import { MyErrorStateMatcher } from 'src/app/domain/models/entities/utils/error-state-matcher';
import { Product } from 'src/app/domain/models/product';
import { Sale } from 'src/app/domain/models/sale';
import { AppState as AuthS } from 'src/app/UI/auth/state/auth.reducer';
import { selectProducts } from 'src/app/UI/auth/state/auth.selector';
import { updateSale, updateSaleInstance } from '../../../state/sales.actions';
import { AppState as AppS } from '../../../state/sales.reducer';
import { selectSaleUpdateState } from '../../../state/sales.selector';

@Component({
  selector: 'app-update-sale-modal',
  templateUrl: './update-sale-modal.component.html',
  styleUrls: ['./update-sale-modal.component.css']
})
export class UpdateSaleModalComponent implements OnInit {

  @ViewChild('formDirective') formDirective: FormGroupDirective

  public saleEdit: Sale; //Datos de usuario a modificar

  @Input() mensaje: any;
  saleForm: FormGroup;

  public status: string;
  updating$: boolean;
  error$: any;

  matcher = new MyErrorStateMatcher();

  filteredOptions: Observable<Product[]>

  public productsMultiFilterCtrl: FormControl = new FormControl();

  public filteredProductsMulti: ReplaySubject<any> = new ReplaySubject(1);

  @ViewChild('multiSelect', { static: true }) multiSelect: MatSelect;
  protected _onDestroy = new Subject();

  selectedProducts: Array<Iproduct> = [];
  selected: [];

  products: Array<Product>;

  productsDetail: Array<Product> = [];

  constructor(
    public dialogRef: MatDialogRef<UpdateSaleModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Sale,
    public fb: FormBuilder,
    private store: Store<AppS>,
    private storeauth: Store<AuthS>,
    private _snackBar: MatSnackBar,
  ) {
    console.log(data)
    data.detailSale.forEach(detail => {
      this.productsDetail.push(detail.product)
      const product: Iproduct = {
        id: detail.product.id,
        price: detail.price_x_unity,
        quantity: detail.quantity,
        name: detail.product.name,
      }
      this.selectedProducts.push(product);
    });
  }

  ngOnInit() {
    this.store.dispatch(updateSaleInstance());
    this.saleForm = this.fb.group({
      productsMultiCtrl: [this.productsDetail, [Validators.required]],
      id: [this.data.id, [Validators.required]],
    });

    this.store.select(selectSaleUpdateState).subscribe(({ errors, loading, done }) => {
      this.error$ = errors != null ? errors : null;
      this.updating$ = loading;

      if (done) {
        this._snackBar.open("Modificado Correctamente", "Correcto", {
          duration: 4000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          panelClass: ['success-alert']
        });
        this.saleForm.reset();
        this.formDirective.resetForm();
        this.store.dispatch(updateSaleInstance());
        this.dialogRef.close();
      }
    })

    this.storeauth.select(selectProducts).subscribe((products) => {
      this.products = products;

      this.filteredProductsMulti.next(this.products.slice());

      this.productsMultiFilterCtrl.valueChanges.pipe(takeUntil(this._onDestroy))
        .subscribe(() => {
          this.filterProductsMulti();
        });
    });

  }

  ngOnDestroy(): void {
    this._onDestroy.next;

    this._onDestroy.complete();
  }

  onSubmit(formDirective: FormGroupDirective) {
    const venta: UpdateSaleDto = {
      id: this.saleForm.value.id,
      products: this.selectedProducts,
    };
    this.store.dispatch(updateSale({ venta }));
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  change(data: Array<Product>) {
    data.forEach(product => {
      const index = this.selectedProducts.findIndex(p => p.id === product.id);
      const selected: Iproduct = {
        id: product.id,
        name: product.name,
        quantity: 1,
        price: product.price,
      }
      if (index < 0) {
        this.selectedProducts.push(selected)
      }
    });

    for (let index = 0; index < this.selectedProducts.length; index++) {
      const find = data.findIndex(p => p.id === this.selectedProducts[index].id);
      if (find < 0) this.selectedProducts.splice(index, 1);

    }
  }

  calcularTotal(): number {
    let total = 0;
    this.selectedProducts.forEach(product => {
      total = total + (product.price * product.quantity);
    });
    return total;
  }

  ngAfterViewInit() {
    this.setInitialValue()
  }

  protected setInitialValue() {
    this.filteredProductsMulti
      .pipe(take(1), takeUntil(this._onDestroy))
      .subscribe(() => {
        this.multiSelect.compareWith = (a: Product, b: Product) => a && b && a.id === b.id;
      });

  }

  protected filterProductsMulti() {
    if (!this.products) {
      return;
    }
    let search = this.productsMultiFilterCtrl.value;
    if (!search) {
      this.filteredProductsMulti.next(this.products.slice());
      return;
    } else {
      search = search.toLowerCase();
    }
    this.filteredProductsMulti.next(
      this.products.filter(product => product.name.toLowerCase().indexOf(search) > -1)
    );
  }

  displayFn(user: Product): string {
    return user && user.name ? user.name : '';
  }

  private _filter(name: string): Product[] {
    const filterValue = name.toLowerCase();

    return this.products.filter(option => option.name.toLowerCase().includes(filterValue));
  }

}
