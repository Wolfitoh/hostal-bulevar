import { Component, OnInit } from '@angular/core';
import { ItemSidebar } from 'src/app/domain/models/entities/utils/item-sidebar';


@Component({
  selector: 'app-list-sidebar',
  templateUrl: './list-sidebar.component.html',
  styleUrls: ['./list-sidebar.component.css']
})
export class ListSidebarComponent implements OnInit {
  public items: ItemSidebar[] = [
    { label: 'Inicio', icon: 'fa-solid fa-house', url: '/admin/home' },
    { label: 'Usuarios', icon: 'fa-solid fa-user-nurse', url: '/admin/usuarios' },
    { label: 'Habitaciones', icon: 'fa-solid fa-bed', url: '/admin/habitaciones' },
    { label: 'Estancias', icon: 'fa-solid fa-hotel', url: '/admin/estancias' },
    { label: 'Productos', icon: 'fa-solid fa-shop', url: '/admin/productos' },
    { label: 'Ventas', icon: 'fa-solid fa-arrow-right-to-city', url: '/admin/ventas' },
    { label: 'Gastos', icon: 'fa-solid fa-arrow-down-wide-short', url: '/admin/gastos' },
  ];

  constructor() { }

  ngOnInit() {
  }

}
