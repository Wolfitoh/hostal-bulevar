import { Component, OnInit, OnDestroy } from '@angular/core';
import { Store } from '@ngrx/store';
import { isLoading } from 'src/app/state/actions/ui.actions';
import { AppState } from 'src/app/state/app.state';
import { Subscription, Observable } from 'rxjs';
import { selectUILoading } from 'src/app/state/selectors/ui.selectors';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit, OnDestroy {

  loading$: Observable<boolean> = new Observable();
  uiSubcription: Subscription;
  constructor(
    private store: Store<AppState>
  ) { }


  ngOnInit() {
    this.loading$ = this.store.select(selectUILoading);
  }

  ngOnDestroy() {
    //this.loading$.unsubscribe();
  }

}
