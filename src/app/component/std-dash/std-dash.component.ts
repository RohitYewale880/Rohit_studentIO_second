import { Component, OnInit } from '@angular/core';
import { findIndex } from 'rxjs';
import { Istd } from 'src/app/modals/std';
import { SnakbarService } from 'src/app/services/snakbar.service';

@Component({
  selector: 'app-std-dash',
  templateUrl: './std-dash.component.html',
  styleUrls: ['./std-dash.component.scss']
})
export class StdDashComponent implements OnInit {

  stdarr ! :Array<Istd>
  editstdobj!:Istd
  constructor(
    private snakbar : SnakbarService
  ) { }

  ngOnInit(): void {
    if(localStorage.getItem('stdArr')){
      this.stdarr = JSON.parse(localStorage.getItem('stdArr') || '[]')
    }else{
      this.stdarr = []
    }
  }

  Addstd(std : Istd){
    this.stdarr.push(std)
    localStorage.setItem('stdArr', JSON.stringify(this.stdarr))
    this.snakbar.OpenSnakbar(`The student ${std.fname} ${std.lname}is Added successfully`)
  }

  onremove(id : string){
    let geindex = this.stdarr.findIndex((ele) => ele.stdId === id)
    let std = this.stdarr.splice(geindex, 1)
    localStorage.setItem('stdArr', JSON.stringify(this.stdarr))
    this.snakbar.OpenSnakbar(`The student ${std[0].fname} ${std[0].lname}is Removed successfully`)
  }

  Geteditstd(std :Istd){
    this.editstdobj = std
  }

  updatestd(std :Istd){
    let getindex = this.stdarr.findIndex((ele) => ele.stdId === std.stdId)
    this.stdarr[getindex]=std
    localStorage.setItem('stdArr', JSON.stringify(this.stdarr))
    this.snakbar.OpenSnakbar(`The student ${std.fname} ${std.lname}is Updated successfully`)
  }
}
