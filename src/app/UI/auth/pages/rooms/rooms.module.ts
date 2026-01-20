import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoomsComponent } from './rooms.component';
import { RoomsRoutingModule } from './rooms-routing.module';
import { UsersModule } from '../users/users.module';
import { SharedModule } from '../../shared/shared.module';

import { MatTabsModule } from '@angular/material/tabs';
import { PrimaryBlockComponent } from './pages/show-rooms/components/organisms/primary-block/primary-block.component';
import { ShowRoomsComponent } from './pages/show-rooms/show-rooms.component';
import { CardRoomButtonComponent } from './pages/show-rooms/components/atoms/card-room-button/card-room-button.component';
import { ListRoomsComponent } from './pages/show-rooms/components/molecules/list-rooms/list-rooms.component';
import { ListRoomsItemComponent } from './pages/show-rooms/components/atoms/list-rooms-item/list-rooms-item.component';
import { StateComponent } from './pages/show-rooms/components/atoms/state/state.component';
import { MatSidenavModule } from '@angular/material/sidenav';
import { StoreModule } from '@ngrx/store';
import { roomsReducer } from './state/rooms.reducers';
import { EffectsModule } from '@ngrx/effects';
import { RoomsEffects } from './state/rooms.effects';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RoomDetailDrawerComponent } from './pages/show-rooms/components/organisms/room-detail-drawer/room-detail-drawer.component';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { DialogModule } from '@angular/cdk/dialog';
import { CreateRoomModalComponent } from './pages/show-rooms/components/organisms/create-room-modal/create-room-modal.component';
import { OpenModalButtonComponent } from './pages/show-rooms/components/atoms/open-modal-button/open-modal-button.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { HttpClientModule } from '@angular/common/http';
import { MatDialogModule } from '@angular/material/dialog';
import { MatMenuModule } from '@angular/material/menu';
import { UpdateRoomModalComponent } from './pages/show-rooms/components/organisms/update-room-modal/update-room-modal.component';

@NgModule({
  imports: [
    RoomsRoutingModule,
    MatDialogModule,
    MatMenuModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    HttpClientModule,
    CommonModule,
    SharedModule,
    MatTabsModule,
    MatSidenavModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatIconModule,
    DialogModule,
    StoreModule.forFeature('habitaciones', roomsReducer),
    EffectsModule.forFeature([RoomsEffects]),
  ],
  declarations: [
    RoomsComponent,
    RoomDetailDrawerComponent,
    ShowRoomsComponent,
    PrimaryBlockComponent,
    CardRoomButtonComponent,
    ListRoomsComponent,
    ListRoomsItemComponent,
    StateComponent,
    CreateRoomModalComponent,
    UpdateRoomModalComponent,
    OpenModalButtonComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class RoomsModule { }
