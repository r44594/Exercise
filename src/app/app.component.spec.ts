import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { CalculatorComponent } from './components/calculator/calculator.component';

describe('AppComponent', () => {
  // שלב 1: הקמת ה"מעבדה" לפני כל בדיקה
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // אנחנו חייבים לייבא את AppComponent כי אותו אנחנו בודקים
      imports: [AppComponent], 
    }).compileComponents();
  });

  // בדיקה 1: האם הקומפוננטה בכלל מצליחה לעלות? (בדיקת "חיות")
  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy(); // אם זה עובר, הבסיס תקין
  });

  // בדיקה 2: אימות הנתונים (המשתנה title)
  // בצוות בודקים שה-title תואם למה שהגדרת ב-TS
it(`should have the 'children' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    // שינינו מ-'first-work' ל-'children' כי זה מה שכתבת ב-class AppComponent
    expect(app.title).toEqual('children'); 
  });

  // בדיקה 3: אימות ה-HTML (מה המשתמש רואה?)
  // מכיוון שמחקת את ה-h1, הטסט הישן יכשל. בצוות נכתוב טסט שבודק שהמחשבון מוצג.
  it('should render the calculator component', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges(); // גורם לאנגולר לרנדר את ה-HTML
    const compiled = fixture.nativeElement as HTMLElement;
    
    // אנחנו מחפשים בתוך ה-HTML את התגית של המחשבון
    const calculatorElement = compiled.querySelector('app-calculator');
    expect(calculatorElement).toBeTruthy(); // בודק שהמחשבון באמת נמצא שם
  });
});