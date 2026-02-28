import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChazaraComponent } from './chazara.component';

describe('ChazaraComponent', () => {
  let component: ChazaraComponent;
  let fixture: ComponentFixture<ChazaraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChazaraComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChazaraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
