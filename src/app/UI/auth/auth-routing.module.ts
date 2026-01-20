import { NgModule } from '@angular/core';

import { Routes, RouterModule } from '@angular/router';
import { AuthGuard } from 'src/app/state/shared/auth.guard';

import { AuthComponent } from './auth.component';
import { HomeComponent } from './pages/home/home.component';


const routes: Routes = [
    {
        path: '',
        component: AuthComponent,
        children: [
            { path: 'home', component: HomeComponent },
            {
                path: 'usuarios',
                loadChildren: () => import('./pages/users/users.module').then(m => m.UsersModule)
            },
            {
                path: 'habitaciones',
                loadChildren: () => import('./pages/rooms/rooms.module').then(m => m.RoomsModule)
            },
            {
                path: 'estancias',
                loadChildren: () => import('./pages/stays/stays.module').then(m => m.StaysModule)
            },
            {
                path: 'productos',
                loadChildren: () => import('./pages/products/products.module').then(m => m.ProductsModule)
            },
            {
                path: 'ventas',
                loadChildren: () => import('./pages/sales/sales.module').then(m => m.SalesModule)
            },
            {
                path: 'gastos',
                loadChildren: () => import('./pages/expenses/expenses.module').then(m => m.ExpensesModule)
            },
            { path: '', redirectTo: 'home', pathMatch: "full" },
        ],
        canActivate: [AuthGuard]
    }
];


@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class AuthRoutingModule { }
