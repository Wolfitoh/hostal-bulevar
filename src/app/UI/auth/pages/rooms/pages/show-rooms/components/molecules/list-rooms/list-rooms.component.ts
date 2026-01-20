import { Component, OnInit, Input } from '@angular/core';
import { Store } from '@ngrx/store';
import { Room } from 'src/app/domain/models/room';
import { AppState } from '../../../../../state/rooms.reducers';
import { selectRoomLoadState, selectRooms } from '../../../../../state/rooms.selectors';

@Component({
  selector: 'app-list-rooms',
  templateUrl: './list-rooms.component.html',
  styleUrls: ['./list-rooms.component.css']
})
export class ListRoomsComponent implements OnInit {
  @Input() filter: string;
  loading$: boolean;
  errorLoad$: any;
  rooms$: Array<Room>;

  constructor(private store: Store<AppState>) { }

  ngOnInit() {
    this.store.select(selectRoomLoadState).subscribe(({ errors, loading }) => {
      this.errorLoad$ = errors != null ? "No hay datos para mostrar" : null;
      this.loading$ = loading;
    })
    this.store.select(selectRooms).subscribe((rooms) => {
      if (rooms != null) {
        console.log(this.filter)
        let filter_rooms = rooms.filter(d => d.state == this.filter)
        this.rooms$ = filter_rooms;
      } else {
        this.rooms$ = rooms;
      }
    });
  }

}
