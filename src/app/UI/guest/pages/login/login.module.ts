import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from 'src/app/app-routing.module';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule, MatRippleModule } from '@angular/material/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { LoginComponent } from './login.component';

import { LoginFormComponent } from './components/organisms/login-form/login-form.component';
import { LoginFormHeaderComponent } from './components/molecules/login-form-header/login-form-header.component';
import { LogoComponent } from './components/atoms/logo/logo.component';
import { SharedModule } from 'src/app/UI/auth/shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    HttpClientModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    SharedModule,
  ],
  declarations: [
    LoginComponent,
    LoginFormComponent,
    LoginFormHeaderComponent,
    LogoComponent,
  ],
  exports: [LogoComponent]
})
export class LoginModule { }
