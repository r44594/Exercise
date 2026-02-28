import { Component, computed, Signal, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { single } from 'rxjs';

@Component({
  selector: 'app-hash',
  imports: [FormsModule],
  templateUrl: './hash.component.html',
  styleUrl: './hash.component.css'
})
export class HashComponent {
  word:WritableSignal<string>=signal("");
  selectActions:WritableSignal<string>=signal("");
  arr1 = ["א", "ב", "ג", "ד", "ה", "ו", "ז", "ח", "ט", "י", "כ"];
arr2 = ["ת", "ש", "ר", "ק", "צ", "פ", "ע", "ס", "נ", "מ", "ל"];
 result:Signal<string> = computed(() => {
  let w="";
  let index=0;
  let zover=0;
    switch (this.selectActions()) {
      case "את בש":
       for(let i=0;i<this.word().length;i++){
        const letter=this.word().charAt(i);
        if(this.arr1.includes(letter)){
           index=this.arr1.indexOf(letter);
           w=w+this.arr2[index];
        }
      else  if(this.arr2.includes(letter)){
          index=this.arr2.indexOf(letter);
          w=w+this.arr1[index];
        }
        else
          w=w+letter
       }
     return w;
  
      case "אות אחרי":
        for(let i=0;i<this.word().length;i++){
          const letter=this.word().charAt(i);
          if(this.arr1.includes(letter)){
             if(this.arr1.indexOf(letter)==this.arr1.length-1)
               w=w+this.arr2[this.arr2.length-1];
              else{
            index=this.arr1.indexOf(letter)
            w=w+this.arr1[index+1];
            }
          }
          else if(this.arr2.includes(letter)){
            index=this.arr2.indexOf(letter);
            if(index==0)
              w=w+this.arr1[0];
            else
            w=w+this.arr2[index-1]
          }
          else
            w=w+letter;
        }
        return w;
        case "גימטריה":
          for(let i=0;i<this.word().length;i++){
            const letter=this.word().charAt(i);
            if(this.arr1.includes(letter)){
              index=this.arr1.indexOf(letter);
                 zover=zover+index+1;
            }
            else if(this.arr2.includes(letter)){
              index=this.arr2.indexOf(letter);
              zover=zover+(this.arr2.length-1-index);
            }
    }
    return zover.toString();    
  }
  return w;
      
 })
}
