import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from 'src/app/app-routing.module';

import { LoginModule } from './pages/login/login.module';
import { GuestComponent } from './guest.component';

@NgModule({
    imports: [
        CommonModule,
        AppRoutingModule,
        LoginModule
    ],
    declarations: [
        GuestComponent,
    ]
})
export class GuestModule { }