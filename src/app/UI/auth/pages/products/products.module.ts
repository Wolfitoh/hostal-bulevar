import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsComponent } from './products.component';
import { ProductsRoutingModule } from './products-routing.module';
import { SharedModule } from '../../shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatPaginatorModule } from '@angular/material/paginator';
import { HttpClientModule } from '@angular/common/http';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { ProductFirstBlockComponent } from './components/organisms/product-first-block/product-first-block.component';
import { ProductSecondBlockComponent } from './components/organisms/product-second-block/product-second-block.component';
import { ProductsTableComponent } from './components/molecules/products-table/products-table.component';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialogModule } from '@angular/material/dialog';
import { ProductsFormComponent } from './components/molecules/products-form/products-form.component';
import { ProductFormEditComponent } from './components/molecules/product-form-edit/product-form-edit.component';
import { NgxPermissionsModule } from 'ngx-permissions';
import { ProductUpdateStockComponent } from './components/molecules/product-update-stock/product-update-stock.component';

@NgModule({
  imports: [
    MatDialogModule,
    CommonModule,
    ProductsRoutingModule,
    SharedModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressBarModule,
    MatIconModule,
    MatButtonModule,
    MatSortModule,
    MatTableModule,
    MatTooltipModule,
    MatPaginatorModule,
    HttpClientModule,
    MatMenuModule,
  ],
  declarations: [
    ProductsComponent,
    ProductFirstBlockComponent,
    ProductSecondBlockComponent,
    ProductsTableComponent,
    ProductsFormComponent,
    ProductFormEditComponent,
    ProductUpdateStockComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ProductsModule { }
