import { Component, OnInit, Input } from '@angular/core';
import { Store } from '@ngrx/store';
import { Room } from 'src/app/domain/models/room';
import { openModal } from '../../../../../state/rooms.actions';
import { AppState } from '../../../../../state/rooms.reducers';

@Component({
  selector: 'app-card-room-button',
  templateUrl: './card-room-button.component.html',
  styleUrls: ['./card-room-button.component.css']
})
export class CardRoomButtonComponent implements OnInit {

  @Input() room: Room;

  constructor(private store: Store<AppState>,) { }

  ngOnInit() {
  }

  openModal() {
    this.store.dispatch(openModal({ habitacion: this.room }));
  }

}
