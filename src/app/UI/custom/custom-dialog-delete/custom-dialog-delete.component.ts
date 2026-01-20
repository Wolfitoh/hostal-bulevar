import { DialogRef, DIALOG_DATA } from '@angular/cdk/dialog';
import { Component, OnInit, Input, Inject } from '@angular/core';

@Component({
  selector: 'app-custom-dialog-delete',
  templateUrl: './custom-dialog-delete.component.html',
  styleUrls: ['./custom-dialog-delete.component.css']
})
export class CustomDialogDeleteComponent implements OnInit {
  onDelete = function (callback: () => {}) {
    callback();
  }

  @Input() action: Function = () => { };

  constructor(public dialogRef: DialogRef,
    @Inject(DIALOG_DATA) public data: { function: () => {} }) {

  }

  ngOnInit() {
  }

}
