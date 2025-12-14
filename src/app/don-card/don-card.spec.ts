import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DonCard } from './don-card';

describe('DonCard', () => {
  let component: DonCard;
  let fixture: ComponentFixture<DonCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DonCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DonCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
