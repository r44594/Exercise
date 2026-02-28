import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chazara',
  imports: [FormsModule,CommonModule],
  templateUrl: './chazara.component.html',
  styleUrl: './chazara.component.css'
})
export class ChazaraComponent {
chazara:string='רשימת המשימות שלי:'
arrtasks:string[]=['שיעורי בית','ללמוד למבחן','לצאת להליכה','לקום  מוקדם','לרחוץ כלים','לקפל כביסה',' תור לרופא שניים ']
actionselect:string='';
arrlast:string[]=[]
last(){
  if(this.arrlast.length>3)
     this.arrlast.shift();
    else{
      this.arrlast.push(this.actionselect)
    }
}
 delete(){
  this.arrlast.shift();
 }
}
