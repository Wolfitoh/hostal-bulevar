import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormGroupDirective, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { NgxRolesService } from 'ngx-permissions';
import { LoginDto } from 'src/app/domain/models/dto/login.dto';
import { MyErrorStateMatcher } from 'src/app/domain/models/entities/utils/error-state-matcher';
import { AuthService } from 'src/app/infraestructure/services/auth.service';
import { login } from 'src/app/state/actions/global-auth.actions';
import { AppState } from 'src/app/state/app.state';
import { selectLoginState, selectUserState } from 'src/app/state/selectors/global-auth.selector';
import { selectUILoading } from 'src/app/state/selectors/ui.selectors';

@Component({
  selector: 'app-login-form',
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.css']
})
export class LoginFormComponent implements OnInit {
  @ViewChild('formDirective') formDirective: FormGroupDirective

  loginForm: FormGroup;

  showErrorMessage = false;

  public showPassword: boolean = false;

  public status: string;

  matcher = new MyErrorStateMatcher();

  loading$: boolean;
  error$: any;

  constructor(
    private store: Store<AppState>,
    private _snackBar: MatSnackBar,
    public authService: AuthService,
    private roleService: NgxRolesService,
    public fb: FormBuilder, public router: Router) {
    if (this.authService.isLoggedIn === true) {
      this.router.navigate(['admin']);
    }
    this.loginForm = this.fb.group({
      usuario: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(16)]],
      contrasena: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(16)]],
    });
  }

  ngOnInit() {
    this.store.select(selectLoginState).subscribe(({ errors, loading, done }) => {
      this.error$ = errors != null ? errors : null;
      this.loading$ = loading;

      if (done) {
        this._snackBar.open("Logeado Correctamente", "Correcto", {
          duration: 4000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          panelClass: ['success-alert']
        });
        this.loginForm.reset();
        this.formDirective.resetForm();
      }
    })

    this.store.select(selectUserState).subscribe((response) => {
      if (response) {
        localStorage.setItem('access_token', response.token);
        localStorage.setItem('uuid', response.user.uuid!);
        localStorage.setItem('nombre', response.user.name + ' ' + response.user.lastname);
        let role = '';
        console.log(response.user.type.name)
        switch (response.user.type.name) {
          case "Administrador":
            role = 'ADMIN'
            break;
          case "Usuario":
            role = 'USER'
            break;
        }
        this.roleService.flushRoles();
        this.roleService.addRole('' + role, ['']);
        localStorage.setItem('role', role);
        this.router.navigate(['admin']);
      }
    })

  }

  onSubmit(formDirective: FormGroupDirective) {
    const dto: LoginDto = {
      user: this.loginForm.value.usuario,
      password: this.loginForm.value.contrasena,
    };
    this.store.dispatch(login({ dto }));
  }

}
