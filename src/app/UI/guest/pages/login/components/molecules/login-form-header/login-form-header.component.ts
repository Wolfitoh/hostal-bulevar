import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-login-form-header',
  templateUrl: './login-form-header.component.html',
  styleUrls: ['./login-form-header.component.css']
})
export class LoginFormHeaderComponent implements OnInit {
  showErrorMessage = false;
  constructor() { }

  ngOnInit() {
  }

}
