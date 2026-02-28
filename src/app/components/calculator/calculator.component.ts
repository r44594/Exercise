import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculator',
  imports: [FormsModule,FormsModule],
  templateUrl: './calculator.component.html',
  styleUrl: './calculator.component.css'

})

export class CalculatorComponent {
titel:string="מחשבון";
num1:number=0;
num2:number=0;
result:number | null=null;
chishuv(value:string){
  if(value=='+')
    this.result=this.num1+this.num2;
  else if(value=='-')
    this.result=this.num1-this.num2;
  else if(value=='*')
    this.result=this.num1*this.num2;
  else if(value=="/")
  this.result=this.num1/this.num2;
}
};
