import { NgModule } from '@angular/core';

import { Routes, RouterModule } from '@angular/router';
import { ShowStaysComponent } from './pages/show-stays/show-stays.component';

;
import { StaysComponent } from './stays.component';



const routes: Routes = [
    {
        path: '',
        component: StaysComponent,
        children: [
            { path: 'listar', component: ShowStaysComponent },
            { path: '', redirectTo: 'listar', pathMatch: "full" },
        ]
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class StaysRoutingModule { }
