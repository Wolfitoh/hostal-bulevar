import { Component, Input, OnInit } from '@angular/core';
import { Stay } from 'src/app/domain/models/stay';

@Component({
  selector: 'app-user-card-section',
  templateUrl: './user-card-section.component.html',
  styleUrls: ['./user-card-section.component.css']
})
export class UserCardSectionComponent implements OnInit {
  @Input() stay: Stay;

  constructor() { }

  ngOnInit() {
  }

}
