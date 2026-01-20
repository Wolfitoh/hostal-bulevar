import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StaysComponent } from './stays.component';
import { SharedModule } from '../../shared/shared.module';
import { StaysRoutingModule } from './stays-routing.module';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { ShowStaysComponent } from './pages/show-stays/show-stays.component';
import { StaysTableComponent } from './pages/show-stays/components/molecules/stays-table/stays-table.component';
import { MatIconModule } from '@angular/material/icon';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatPaginatorModule } from '@angular/material/paginator';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { staysReducer } from './state/stays.reducers';
import { StaysEffects } from './state/stays.effects';
import { MatInputModule } from '@angular/material/input';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { AddButtonComponent } from './pages/show-stays/components/atoms/add-button/add-button.component';
import { MatSidenavModule } from '@angular/material/sidenav';
import { StayDetailDrawerComponent } from './pages/show-stays/components/organisms/stay-detail-drawer/stay-detail-drawer.component';
import { UserCardSectionComponent } from './pages/show-stays/components/molecules/user-card-section/user-card-section.component';
import { RoomCardSectionComponent } from './pages/show-stays/components/molecules/room-card-section/room-card-section.component';
import { PaymentCardSectionComponent } from './pages/show-stays/components/molecules/payment-card-section/payment-card-section.component';
import { CreateStayModalComponent } from './pages/show-stays/components/organisms/create-stay-modal/create-stay-modal.component';

import { NgxMatDatetimePickerModule, NgxMatNativeDateModule, NgxMatTimepickerModule } from '@angular-material-components/datetime-picker';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { PayStayModalComponent } from './pages/show-stays/components/organisms/pay-stay-modal/pay-stay-modal.component';
import { ExportToModalComponent } from './pages/show-stays/components/organisms/export-to-modal/export-to-modal.component';
import { ExportToButtonComponent } from './pages/show-stays/components/atoms/export-to-button/export-to-button.component';
import { UpdateStayModalComponent } from './pages/show-stays/components/organisms/update-stay-modal/update-stay-modal.component';
@NgModule({
  imports: [
    StaysRoutingModule,
    CommonModule,
    SharedModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatProgressBarModule,
    MatIconModule,
    MatButtonModule,
    MatSortModule,
    MatTableModule,
    MatMenuModule,
    MatSidenavModule,
    MatTooltipModule,
    MatPaginatorModule,
    HttpClientModule,
    MatNativeDateModule,
    MatDatepickerModule,
    NgxMatDatetimePickerModule,
    NgxMatNativeDateModule,
    NgxMatTimepickerModule,
    StoreModule.forFeature('estancias', staysReducer),
    EffectsModule.forFeature([StaysEffects]),
  ],
  declarations: [
    StaysComponent,
    ShowStaysComponent,
    StaysTableComponent,
    AddButtonComponent,
    StayDetailDrawerComponent,
    UserCardSectionComponent,
    RoomCardSectionComponent,
    PaymentCardSectionComponent,
    CreateStayModalComponent,
    PayStayModalComponent,
    ExportToModalComponent,
    ExportToButtonComponent,
    UpdateStayModalComponent,
  ]
})
export class StaysModule { }
