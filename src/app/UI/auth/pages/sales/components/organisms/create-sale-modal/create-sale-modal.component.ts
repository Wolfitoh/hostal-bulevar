import { AfterViewInit, Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormControl, FormGroup, FormGroupDirective, NgForm, UntypedFormBuilder, Validators } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSelect } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { map, Observable, ReplaySubject, startWith, Subject, Subscription, take, takeUntil } from 'rxjs';
import { CreateSaleDto } from 'src/app/domain/models/dto/create-sale.dto';
import { Iproduct } from 'src/app/domain/models/entities/iproduct';
import { Product } from 'src/app/domain/models/product';
import { Sale } from 'src/app/domain/models/sale';
import { createSale, createSaleInstance } from '../../../state/sales.actions';
import { AppState } from '../../../state/sales.reducer';
import { selectSaleCreateState } from '../../../state/sales.selector';
import { selectProducts } from 'src/app/UI/auth/state/auth.selector';
import { AppState as AuthS } from 'src/app/UI/auth/state/auth.reducer';

/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

@Component({
  selector: 'app-create-sale-modal',
  templateUrl: './create-sale-modal.component.html',
  styleUrls: ['./create-sale-modal.component.css']
})

export class CreateSaleModalComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('formDirective') formDirective: FormGroupDirective
  @Input() mensaje: any;

  public activeRooms: Array<Sale>;
  public status: string;
  creating$: boolean;
  error$: any;

  products: Array<Product>;

  public user = localStorage.getItem('uuid');

  matcher = new MyErrorStateMatcher();
  createSubs: Subscription;

  filteredOptions: Observable<Product[]>

  public productsMultiFilterCtrl: FormControl = new FormControl();

  public filteredProductsMulti: ReplaySubject<any> = new ReplaySubject(1);

  @ViewChild('multiSelect', { static: true }) multiSelect: MatSelect;
  protected _onDestroy = new Subject();

  public selectedProducts: Array<any> = [];
  selected: [];

  saleForm: FormGroup;

  constructor(
    public dialogRef: MatDialogRef<CreateSaleModalComponent>,
    public fb: UntypedFormBuilder,
    private store: Store<AppState>,
    private storeauth: Store<AuthS>,
    private _snackBar: MatSnackBar,
  ) {
    this.saleForm = this.fb.group({
      productsMultiCtrl: ['', [Validators.required]],
    });
  }

  ngOnDestroy(): void {
    this.createSubs.unsubscribe
    this._onDestroy.next;

    this._onDestroy.complete();
  }

  change(data: Array<Product>) {
    data.forEach(product => {
      const index = this.selectedProducts.findIndex(p => p.id === product.id);
      let selected: Iproduct = {
        id: product.id,
        name: product.name,
        quantity: 1,
        price: product.price,
      }
      if (index < 0) {
        this.selectedProducts = [...this.selectedProducts, { ...product, quantity: 1, }]
      }
    });

    for (let index = 0; index < this.selectedProducts.length; index++) {
      const find = data.findIndex(p => p.id === this.selectedProducts[index].id);
      if (find < 0) this.selectedProducts.splice(index, 1);

    }
  }

  ngOnInit() {
    this.store.dispatch(createSaleInstance());
    this.createSubs = this.store.select(selectSaleCreateState).subscribe(({ errors, loading, done }) => {
      this.error$ = errors != null ? errors : null;
      this.creating$ = loading;

      if (done) {
        this._snackBar.open("Registrado Correctamente", "Correcto", {
          duration: 4000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          panelClass: ['success-alert']
        });
        this.saleForm.reset();
        this.formDirective.resetForm();
        this.store.dispatch(createSaleInstance());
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

  displayFn(product: Product): string {
    return product && product.name ? product.name : '';
  }

  onSubmit(formDirective: FormGroupDirective) {
    const venta: CreateSaleDto = {
      products: [...this.selectedProducts],
      user: this.user!
    };
    this.store.dispatch(createSale({ venta }));
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

}
