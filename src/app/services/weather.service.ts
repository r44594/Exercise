import { Injectable } from '@angular/core';
import { WeatherModel } from '../models/weather.model';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
   data:WeatherModel[]=[];

   getAll(){
    return [...this.data];
   }
add(item:WeatherModel){
this.data.push(item);

}
remove(index:number){
  this.data.splice(index,1);
}

}
