import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Room } from 'src/app/domain/models/room';
import { closeModal, loadRooms } from './state/rooms.actions';
import { AppState } from './state/rooms.reducers';
import { selectOpenModal } from './state/rooms.selectors';

@Component({
  selector: 'app-rooms',
  templateUrl: './rooms.component.html',
  styleUrls: ['./rooms.component.css']
})
export class RoomsComponent implements OnInit {
  room: Room;

  showModal: boolean = false; //propiedad que abre/cierra el modal de modificar

  constructor(private store: Store<AppState>) { }

  onOpenedChange(opened: boolean) {
    console.log('Opened change', opened);
    if (!opened) this.store.dispatch(closeModal());
  }

  ngOnInit() {
    this.store.dispatch(loadRooms());

    this.store.select(selectOpenModal).subscribe((selected) => {
      if (selected != null) {
        this.room = selected;
        this.showModal = true;
      } else {
        this.showModal = false;
      }

    })
  }

}
