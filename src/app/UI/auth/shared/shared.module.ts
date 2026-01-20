import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderBlockComponent } from './header-block/header-block.component';
import { defineLordIconElement } from 'lord-icon-element';
import Lottie from 'lottie-web';
import { AlertErrorComponent } from './alert-error/alert-error.component';
import { NgxPermissionsModule } from 'ngx-permissions';

@NgModule({
  imports: [
    CommonModule
  ],
  declarations: [
    HeaderBlockComponent,
    AlertErrorComponent
  ],
  exports: [
    AlertErrorComponent,
    HeaderBlockComponent,
    NgxPermissionsModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SharedModule {
  constructor() {
    defineLordIconElement(Lottie.loadAnimation);
  }
}
