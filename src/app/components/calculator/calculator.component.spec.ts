import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalculatorComponent } from './calculator.component';

describe('CalculatorComponent', () => {

  
  let component: CalculatorComponent;
  let fixture: ComponentFixture<CalculatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalculatorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalculatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
// טסט בסיסי: בודק שהקומפוננטה עלתה בהצלחה
  it('should create', () => {
    expect(component).toBeTruthy();
  });
// טסט 1: בדיקת חיבור
  it('צריך לחשב חיבור בצורה תקינה (5 + 10 = 15)', () => {
    component.num1 = 5;
    component.num2 = 10;
    component.chishuv('+');
    expect(component.result).toBe(15);
  });

  // טסט 2: בדיקת חיסור
  it('צריך לחשב חיסור בצורה תקינה (20 - 8 = 12)', () => {
    component.num1 = 20;
    component.num2 = 8;
    component.chishuv('-');
    expect(component.result).toBe(12);
  });

  // טסט 3: בדיקת כפל
  it('צריך לחשב כפל בצורה תקינה (4 * 3 = 12)', () => {
    component.num1 = 4;
    component.num2 = 3;
    component.chishuv('*');
    expect(component.result).toBe(12);
  });

  // טסט 4: בדיקת חילוק
  it('צריך לחשב חילוק בצורה תקינה (10 / 2 = 5)', () => {
    component.num1 = 10;
    component.num2 = 2;
    component.chishuv('/');
    expect(component.result).toBe(5);
  });
});
