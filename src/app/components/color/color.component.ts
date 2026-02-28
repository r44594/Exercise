import { Component } from '@angular/core';
import { FormsModule, isFormArray } from '@angular/forms';

@Component({
  selector: 'app-color',
  imports: [FormsModule],
  templateUrl: './color.component.html',
  styleUrl: './color.component.css'
})
export class ColorComponent {
choose:string="בחר צבע רקע לעיגול:"
arrcolor:string[]=['red','green','pink','yellow','purple','gray','orange','white']
selectcolor:string="";
massage:string="";
arr3last:string[]=[];
changecolor(){
if (this.arr3last.includes(this.selectcolor))
      this.massage="צבע זה היה בשימוש לאחרונה"
  else{
    this.massage="";
    if(this.arr3last.length>3){
      // this.arr3last=[];
      this.arr3last.shift();
      }
    else
    this.arr3last.push(this.selectcolor)
  }
}
}
