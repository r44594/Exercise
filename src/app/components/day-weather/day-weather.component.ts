import { Component } from '@angular/core';
import { WeatherModel } from '../../models/weather.model';
import { WeatherService } from '../../services/weather.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-day-weather',
  imports: [FormsModule],
  templateUrl: './day-weather.component.html',
  styleUrl: './day-weather.component.css'
})
export class DayWeatherComponent {
  newWeather:WeatherModel=new WeatherModel();
  constructor(public weatherService:WeatherService){}
addweather(){
  if(this.newWeather.date&&this.newWeather.temperature&&this.newWeather.mashkaim){
    this.weatherService.add(this.newWeather)
    this.newWeather=new WeatherModel();
    alert('היום נוסף בהצלחה!')
  }
  else{
    alert('עליך למלא את התאריך והטמפרטורה והמשקעים לפני!')
  }
}
}
