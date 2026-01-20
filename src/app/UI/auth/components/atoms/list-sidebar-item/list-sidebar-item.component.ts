import { Component, Input, OnInit } from '@angular/core';
import { ItemSidebar } from 'src/app/domain/models/entities/utils/item-sidebar';


@Component({
  selector: 'app-list-sidebar-item',
  templateUrl: './list-sidebar-item.component.html',
  styleUrls: ['./list-sidebar-item.component.css']
})
export class ListSidebarItemComponent implements OnInit {

  @Input() item: ItemSidebar;

  constructor() { }

  ngOnInit() {
  }

}
