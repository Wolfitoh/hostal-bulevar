import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Stay } from 'src/app/domain/models/stay';
import { closeModal, loadStays } from './state/stays.actions';
import { AppState } from './state/stays.reducers';
import { selectOpenModal } from './state/stays.selectors';

@Component({
  selector: 'app-stays',
  templateUrl: './stays.component.html',
  styleUrls: ['./stays.component.css']
})
export class StaysComponent implements OnInit {

  stay: Stay;

  showModal: boolean = false; //propiedad que abre/cierra el modal de modificar

  constructor(private store: Store<AppState>) { }

  onOpenedChange(opened: boolean) {
    console.log('Opened change', opened);
    if (!opened) this.store.dispatch(closeModal());
  }

  ngOnInit() {
    this.store.dispatch(loadStays());

    this.store.select(selectOpenModal).subscribe((selected) => {
      if (selected != null) {
        this.stay = selected;
        this.showModal = true;
      } else {
        this.showModal = false;
      }
    })
  }

}
