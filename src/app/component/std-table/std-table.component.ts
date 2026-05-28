import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Istd } from 'src/app/modals/std';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-std-table',
  templateUrl: './std-table.component.html',
  styleUrls: ['./std-table.component.scss']
})
export class StdTableComponent implements OnInit {

  @Input() stddata! :Array<Istd>
  @Output() emitremoveid : EventEmitter<string> = new EventEmitter<string>()
  @Output() emiteditstd : EventEmitter<Istd> = new EventEmitter<Istd>()
  constructor(
    private matdilog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  trackbyfun(index : number, item : Istd){
    return item.stdId
  }

  onremove(id :string){
    this.matdilog.open(GetconfirmComponent,{
      width:'500px',
      disableClose:true,
      data:`Are you sure do you want to remove this student whos id is ${id}`
    }).afterClosed().subscribe({
      next: res => {
        if(res){
          this.emitremoveid.emit(id)
        }
      }
    })
  }

  editStd(std : Istd){
    this.emiteditstd.emit(std)
  }
}
