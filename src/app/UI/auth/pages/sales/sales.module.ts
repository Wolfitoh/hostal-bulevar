import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SalesComponent } from './sales.component';
import { SalesRoutingModule } from './sales-routing.module';
import { MatDialogModule } from '@angular/material/dialog';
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
import { MatMenuModule } from '@angular/material/menu';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { salesReducer } from './state/sales.reducer';
import { SalesEffects } from './state/sales.effects';
import { SalesTableComponent } from './components/organisms/sales-table/sales-table.component';
import { MatExpansionModule } from '@angular/material/expansion';
import { SaleAddButtonComponent } from './components/atoms/sale-add-button/sale-add-button.component';
import { CreateSaleModalComponent } from './components/organisms/create-sale-modal/create-sale-modal.component';
import { MatSelectModule } from '@angular/material/select';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { NgxMatSelectSearchModule } from 'ngx-mat-select-search';
import { UpdateSaleModalComponent } from './components/organisms/update-sale-modal/update-sale-modal.component';

@NgModule({
  imports: [
    SalesRoutingModule,
    CommonModule,
    MatDialogModule,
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
    MatExpansionModule,
    MatSelectModule,
    NgxMatSelectSearchModule,
    MatAutocompleteModule,
    StoreModule.forFeature('ventas', salesReducer),
    EffectsModule.forFeature([SalesEffects]),
  ],
  declarations: [
    SalesComponent,
    SalesTableComponent,
    SaleAddButtonComponent,
    CreateSaleModalComponent,
    UpdateSaleModalComponent,
  ]
})
export class SalesModule { }
