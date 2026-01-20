import { Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormGroupDirective, NgForm, Validators } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { Store } from '@ngrx/store';
import { CreateUserDto } from 'src/app/domain/models/dto/create-user.dto';
import { TipoUser } from 'src/app/domain/models/entities/tipouser';
import { createUser, createUserInstance } from 'src/app/state/actions/users.actions';
import { AppState } from 'src/app/state/reducers/users.reducers';
import { Observable } from 'rxjs';
import { selectUserCreateState } from 'src/app/state/selectors/users.selectors';
import { selectAlert } from 'src/app/state/selectors/ui.selectors';
import { MatSnackBar } from '@angular/material/snack-bar';

/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

@Component({
  selector: 'app-users-form',
  templateUrl: './users-form.component.html',
  styleUrls: ['./users-form.component.scss']
})
export class UsersFormComponent implements OnInit {

  public showPassword: boolean = false;

  @ViewChild('formDirective') formDirective: FormGroupDirective

  userForm: FormGroup;

  creating$: boolean;
  error$: any;

  tipoUsuario: TipoUser[] = [
    { value: 1, viewValue: 'Usuario' },
    { value: 2, viewValue: 'Administrador' },
  ];

  matcher = new MyErrorStateMatcher();

  constructor(
    public fb: FormBuilder,
    private store: Store<AppState>,
    private _snackBar: MatSnackBar,
  ) {
    this.userForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(40)]],
      apellidos: ['', [Validators.required, Validators.minLength(7), Validators.maxLength(60)]],
      dni: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(8)]],
      usuario: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(16)]],
      email: ['', [Validators.required, Validators.email]],
      contrasena: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(20)]],
      rol: ['', [Validators.required]],
    });
  }

  ngOnInit() {
    this.store.select(selectUserCreateState).subscribe(({ errors, loading, done }) => {
      this.error$ = errors != null ? errors : null;
      this.creating$ = loading;

      if (done) {
        this._snackBar.open("Registrado Correctamente", "Correcto", {
          duration: 4000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          panelClass: ['success-alert']
        });
        this.userForm.reset();
        this.formDirective.resetForm();
        this.store.dispatch(createUserInstance());
      }
    })
  }

  onSubmit(formDirective: FormGroupDirective) {
    const usuario: CreateUserDto = {
      name: this.userForm.value.nombre,
      lastname: this.userForm.value.apellidos,
      dni: this.userForm.value.dni,
      user: this.userForm.value.usuario,
      email: this.userForm.value.email,
      password: this.userForm.value.contrasena,
      type: this.userForm.value.rol,
    };
    this.store.dispatch(createUser({ usuario }));
  }
}
