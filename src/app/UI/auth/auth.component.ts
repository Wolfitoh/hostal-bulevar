import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Component, OnInit } from '@angular/core';
import { MatDrawerMode, MatSidenav } from '@angular/material/sidenav';
import { Store } from '@ngrx/store';
import { Subject, takeUntil } from 'rxjs';
import { loadProducts } from './state/auth.actions';
import { AppState } from './state/auth.reducer';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css']
})
export class AuthComponent implements OnInit {
  opened: boolean = true;
  name: string | null;
  backdrop: boolean = false;
  modevalue: MatDrawerMode = 'side';

  destroyed = new Subject<void>();

  // Create a map to display breakpoint names for demonstration purposes.
  displayNameMap = new Map([
    [Breakpoints.XSmall, true],
    [Breakpoints.Small, true],
    [Breakpoints.Medium, false],
  ]);

  constructor(private breakpointObserver: BreakpointObserver,
    private storeauth: Store<AppState>,) {
    breakpointObserver
      .observe([
        Breakpoints.XSmall,
        Breakpoints.Small,
        Breakpoints.Medium,
      ])
      .pipe(takeUntil(this.destroyed))
      .subscribe(result => {
        for (const query of Object.keys(result.breakpoints)) {
          if (result.breakpoints[query]) {
            this.opened = this.displayNameMap.get(query) ? false : true;
            this.backdrop = this.displayNameMap.get(query) ? true : false;
            this.modevalue = this.displayNameMap.get(query) ? 'over' : 'side';
          }
        }
      });
  }

  ngOnInit() {
    this.storeauth.dispatch(loadProducts())
  }

  logout() { }

}
