import { Component, inject } from '@angular/core';
import { WeatherService } from '../../services/weather.service';
import { WeatherModel } from '../../models/weather.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-month-weather',
  imports: [FormsModule,CommonModule],
  templateUrl: './month-weather.component.html',
  styleUrl: './month-weather.component.css'
})
export class MonthWeatherComponent {

weatherService: WeatherService = inject(WeatherService);
 arrweather:WeatherModel[]=[];
  ngOnInit() {
    this. arrweather = this.weatherService.getAll();  
  }
removeWeather(index:number){
  this.weatherService.remove(index);
   this.arrweather=this.weatherService.getAll();
}



}
