import { NgModule } from '@angular/core';

import { Routes, RouterModule } from '@angular/router';
import { ShowRoomsComponent } from './pages/show-rooms/show-rooms.component';

import { RoomsComponent } from './rooms.component';



const routes: Routes = [
    {
        path: '',
        component: RoomsComponent,
        children: [
            { path: 'listar', component: ShowRoomsComponent },
            { path: 'actualizar', component: ShowRoomsComponent },
            { path: '', redirectTo: 'listar', pathMatch: "full" },
        ]
    },
];


@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class RoomsRoutingModule { }
