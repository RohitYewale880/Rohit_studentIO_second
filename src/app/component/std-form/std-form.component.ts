import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istd } from 'src/app/modals/std';

@Component({
  selector: 'app-std-form',
  templateUrl: './std-form.component.html',
  styleUrls: ['./std-form.component.scss']
})
export class StdFormComponent implements OnInit, OnChanges{

  isineditmode : boolean = false
  @ViewChild('stdform') stdform! : NgForm
  @Output() emitnewobj : EventEmitter<Istd> = new EventEmitter<Istd>()
  @Output() emitupatedobj : EventEmitter<Istd> = new EventEmitter<Istd>()
  @Input() geteditobj! :Istd
  constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['geteditobj'].currentValue){
      this.isineditmode =true
      this.stdform.form.patchValue(this.geteditobj)
    }
  }

  ngOnInit(): void {
  }

  Addstd(){
    if(this.stdform.valid){
      let newobj : Istd ={
        ...this.stdform.value, stdId : Date.now().toString()
      }
      this.emitnewobj.emit(newobj)
      this.stdform.reset()
    }
  }

  updatestd(){
    if(this.stdform.valid){
      let updated_obj : Istd ={
        ...this.stdform.value, stdId : this.geteditobj.stdId
      }
      this.emitupatedobj.emit(updated_obj)
      this.stdform.reset()
      this.isineditmode = false
    }
  }
}
