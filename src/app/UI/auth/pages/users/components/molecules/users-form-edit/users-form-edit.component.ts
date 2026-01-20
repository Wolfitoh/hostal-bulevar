import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormGroupDirective, NgForm, Validators } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { CreateUserDto } from 'src/app/domain/models/dto/create-user.dto';
import { TipoUser } from 'src/app/domain/models/entities/tipouser';
import { TypeUser } from 'src/app/domain/models/type-user';
import { User } from 'src/app/domain/models/user';
import { closeModal, updateUser } from 'src/app/state/actions/users.actions';
import { AppState } from 'src/app/state/reducers/users.reducers';
import { selectOpenModal, selectUserUpdateState } from 'src/app/state/selectors/users.selectors';
import { delay } from 'rxjs/operators';

/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

@Component({
  selector: 'app-users-form-edit',
  templateUrl: './users-form-edit.component.html',
  styleUrls: ['./users-form-edit.component.scss']
})
export class UsersFormEditComponent implements OnInit {

  @ViewChild('modal') modal: ElementRef

  userEdit: User = { uuid: '', name: '', user: '', lastname: '', dni: '', email: '', type: new TypeUser(1, ""), contrasena: '' };; //Datos de usuario a modificar
  showModal: boolean = false; //propiedad que abre/cierra el modal de modificar

  public showPassword: boolean = false; //Mostrar/Ocultar contraseña

  userForm: FormGroup; //Grupo de campos de form

  updating$: boolean;
  error$: any;

  tipoUsuario: TipoUser[] = [
    { value: 1, viewValue: 'Usuario' },
    { value: 2, viewValue: 'Administrador' },
  ]; //Opciones para el select

  matcher = new MyErrorStateMatcher();

  constructor(public fb: FormBuilder,
    private store: Store<AppState>,
    private _snackBar: MatSnackBar,) {
  }

  ngOnInit() {
    this.store.select(selectOpenModal).subscribe((selected) => {

      if (selected != null) {
        this.userEdit = selected;
        this.userForm = this.fb.group({
          uuid: [this.userEdit.uuid, [Validators.required]],
          nombre: [this.userEdit.name, [Validators.required, Validators.minLength(3), Validators.maxLength(40)]],
          apellidos: [this.userEdit.lastname, [Validators.required, Validators.minLength(7), Validators.maxLength(60)]],
          dni: [this.userEdit.dni, [Validators.required, Validators.minLength(8), Validators.maxLength(8)]],
          usuario: [this.userEdit.user, [Validators.required, Validators.minLength(6), Validators.maxLength(16)]],
          email: [this.userEdit.email, [Validators.required, Validators.email]],
          contrasena: ['', [Validators.minLength(6), Validators.maxLength(20)]],
          rol: [selected.type.id, [Validators.required]],
        });
        this.showModal = true;
      } else {
        this.showModal = false;
      }
    })

    this.store.select(selectUserUpdateState).subscribe(({ errors, loading, done }) => {
      this.updating$ = loading;
      this.error$ = errors;

      if (done) {
        this._snackBar.open("Modificado correctamente", "Correcto", {
          duration: 4000,
          horizontalPosition: 'right',
          verticalPosition: 'top',
          panelClass: ['success-alert']
        });
        this.toggleModal()
      }
    })
  }

  onSubmit(formDirective: FormGroupDirective) {
    const usuario: CreateUserDto = {
      uuid: this.userForm.value.uuid,
      name: this.userForm.value.nombre,
      lastname: this.userForm.value.apellidos,
      dni: this.userForm.value.dni,
      user: this.userForm.value.usuario,
      email: this.userForm.value.email,
      password: this.userForm.value.contrasena,
      type: this.userForm.value.rol,
    };
    this.store.dispatch(updateUser({ usuario }));
  }

  toggleModal() {
    this.modal.nativeElement.classList.add('animate__animated', 'animate__bounceOut', 'animate__faster');
    setTimeout(() => {
      this.showModal = false;
      this.store.dispatch(closeModal());
    }, 500);

  }

}
