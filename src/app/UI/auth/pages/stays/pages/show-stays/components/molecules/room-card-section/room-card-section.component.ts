import { Component, Input, OnInit } from '@angular/core';
import { Room } from 'src/app/domain/models/room';

@Component({
  selector: 'app-room-card-section',
  templateUrl: './room-card-section.component.html',
  styleUrls: ['./room-card-section.component.css']
})
export class RoomCardSectionComponent implements OnInit {

  @Input() room: Room;

  constructor() { }

  ngOnInit() {
  }

}
