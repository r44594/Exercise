import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthWeatherComponent } from './month-weather.component';

describe('MonthWeatherComponent', () => {
  let component: MonthWeatherComponent;
  let fixture: ComponentFixture<MonthWeatherComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthWeatherComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MonthWeatherComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
