import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElementCard } from './element-card';

describe('ElementCard', () => {
  let component: ElementCard;
  let fixture: ComponentFixture<ElementCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElementCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ElementCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
