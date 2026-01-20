import { CUSTOM_ELEMENTS_SCHEMA, Injector, LOCALE_ID, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import localeEs from '@angular/common/locales/es'
import { registerLocaleData } from '@angular/common'
registerLocaleData(localeEs, 'es')

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

//NgRx
import { EffectsModule } from '@ngrx/effects';
import { StoreModule } from '@ngrx/store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { environment } from '../environments/environment';

//Templates
import { GuestModule } from './UI/guest/guest.module';
import { CommonModule } from '@angular/common';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ROOT_REDUCERS } from './state/app.state';

import { MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthInterceptor } from './state/shared/authconfig.interceptor';
import { GlobalAuthEffects } from './state/effects/global-auth.effects';

import { NgxPermissionsModule } from 'ngx-permissions';

@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    MatSnackBarModule,
    CommonModule,
    HttpClientModule,
    BrowserAnimationsModule,
    GuestModule,
    BrowserModule,
    AppRoutingModule,
    NgxPermissionsModule.forRoot(),
    EffectsModule.forRoot([GlobalAuthEffects]),
    StoreModule.forRoot(ROOT_REDUCERS),
    StoreDevtoolsModule.instrument({ maxAge: 25, logOnly: environment.production }),
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      multi: true,
      useClass: AuthInterceptor,
    },
    {
      provide: LOCALE_ID,
      useValue: 'es',
    },
  ],
  bootstrap: [AppComponent]
})
export class AppModule {
}
