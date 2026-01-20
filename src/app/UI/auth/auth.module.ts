import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { AuthRoutingModule } from './auth-routing.module';
import { MatPaginatorIntl } from '@angular/material/paginator';
import { MatPaginatorIntlCro } from '../custom/custom-paginator';

import { UsersModule } from './pages/users/users.module';
import { HomeModule } from './pages/home/home.module';
import { LoginModule } from '../guest/pages/login/login.module';

import { AuthComponent } from './auth.component';
import { SidebarComponent } from './components/organisms/sidebar/sidebar.component';
import { MenuTopButtonsRightComponent } from './components/molecules/menu-top-buttons-right/menu-top-buttons-right.component';
import { SidebarHeaderComponent } from './components/molecules/sidebar-header/sidebar-header.component';
import { SidebarLogoComponent } from './components/atoms/sidebar-logo/sidebar-logo.component';
import { ListSidebarItemComponent } from './components/atoms/list-sidebar-item/list-sidebar-item.component';
import { ListSidebarComponent } from './components/molecules/list-sidebar/list-sidebar.component';
import { StoreModule } from '@ngrx/store';
import { authReducer } from './state/auth.reducer';
import { EffectsModule } from '@ngrx/effects';
import { AuthEffects } from './state/auth.effects';
import { MatMenuModule } from '@angular/material/menu';

@NgModule({
    imports: [
        CommonModule,
        HttpClientModule,
        MatIconModule,
        MatButtonModule,
        MatToolbarModule,
        MatSidenavModule,
        HomeModule,
        LoginModule,
        MatMenuModule,
        AuthRoutingModule,
        StoreModule.forFeature('auth', authReducer),
        EffectsModule.forFeature([AuthEffects]),
    ],
    declarations: [
        SidebarComponent,
        MenuTopButtonsRightComponent,
        SidebarHeaderComponent,
        SidebarLogoComponent,
        ListSidebarItemComponent,
        ListSidebarComponent,
        AuthComponent,
    ],
    providers: [{ provide: MatPaginatorIntl, useClass: MatPaginatorIntlCro }],
})
export class AuthModule {
}
