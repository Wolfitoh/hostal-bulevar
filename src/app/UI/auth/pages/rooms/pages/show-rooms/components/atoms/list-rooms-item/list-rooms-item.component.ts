import { Component, OnInit, Input } from '@angular/core';
import { Store } from '@ngrx/store';
import { Room } from 'src/app/domain/models/room';
import { openModal } from '../../../../../state/rooms.actions';
import { AppState } from '../../../../../state/rooms.reducers';

@Component({
  selector: 'app-list-rooms-item',
  templateUrl: './list-rooms-item.component.html',
  styleUrls: ['./list-rooms-item.component.scss']
})
export class ListRoomsItemComponent {

  @Input() room: Room;

  constructor(private store: Store<AppState>) { }


  openModal() {
    this.store.dispatch(openModal({ habitacion: this.room }));
  }

}
