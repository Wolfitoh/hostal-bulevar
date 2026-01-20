import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { UsersComponent } from './users.component';
import { FirstBlockComponent } from './components/organisms/first-block/first-block.component';
import { SecondBlockComponent } from './components/organisms/second-block/second-block.component';
import { UsersFormComponent } from './components/molecules/users-form/users-form.component';
import { MatSelectModule } from '@angular/material/select';
import { UsersTableComponent } from './components/molecules/users-table/users-table.component';

import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatMenuModule } from '@angular/material/menu';
import { EffectsModule } from '@ngrx/effects';
import { UsersEffects } from 'src/app/state/effects/users.effects';
import { StoreModule } from '@ngrx/store';
import { usersReducer } from 'src/app/state/reducers/users.reducers';
import { MatProgressBarModule } from '@angular/material/progress-bar';

import { MatTooltipModule } from '@angular/material/tooltip';
import { UsersFormEditComponent } from './components/molecules/users-form-edit/users-form-edit.component';
import { UsersRoutingModule } from './users-routing.module';
import { HeaderBlockComponent } from '../../shared/header-block/header-block.component';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
    imports: [
        UsersRoutingModule,
        CommonModule,
        FormsModule,
        MatFormFieldModule,
        MatInputModule,
        ReactiveFormsModule,
        HttpClientModule,
        MatIconModule,
        MatButtonModule,
        MatDialogModule,
        MatProgressBarModule,
        MatProgressSpinnerModule,
        MatSelectModule,
        MatPaginatorModule,
        MatTooltipModule,
        MatSortModule,
        MatTableModule,
        MatMenuModule,
        SharedModule,
        StoreModule.forFeature('usuarios', usersReducer),
        EffectsModule.forFeature([UsersEffects]),
    ],
    declarations: [
        UsersComponent,
        FirstBlockComponent,
        SecondBlockComponent,
        UsersFormComponent,
        UsersTableComponent,
        UsersFormEditComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class UsersModule { }
