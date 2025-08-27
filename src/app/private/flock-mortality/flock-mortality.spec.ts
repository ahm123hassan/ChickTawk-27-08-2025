import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlockMortality } from './flock-mortality';

describe('FlockMortality', () => {
  let component: FlockMortality;
  let fixture: ComponentFixture<FlockMortality>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlockMortality]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlockMortality);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
