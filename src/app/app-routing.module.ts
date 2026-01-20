import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GuestComponent } from './UI/guest/guest.component';
import { LoginComponent } from './UI/guest/pages/login/login.component';


const routes: Routes = [
  // guest routes
  {
    path: '',
    component: GuestComponent,
    children: [
      { path: '', component: LoginComponent, pathMatch: "full" },
    ],
  },
  {
    path: 'admin',
    loadChildren: () => import('./UI/auth/auth.module').then(m => m.AuthModule)
  },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
