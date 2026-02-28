import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ChildrenListComponent } from './components/children-list/children-list.component';
import { DeleteChildComponent } from './components/delete-child/delete-child.component';
import { CalculatorComponent } from './components/calculator/calculator.component';
import { HashComponent } from './components/hash/hash.component';
import { ColorComponent } from './components/color/color.component';
import { ChazaraComponent } from './components/chazara/chazara.component';
import { MonthWeatherComponent } from './components/month-weather/month-weather.component';
import { DayWeatherComponent } from './components/day-weather/day-weather.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ChildrenListComponent,DeleteChildComponent,CalculatorComponent
    ,HashComponent,ColorComponent,ChazaraComponent,MonthWeatherComponent,DayWeatherComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'children';
}
