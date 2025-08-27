import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageSensorRange } from './manage-sensor-range';

describe('ManageSensorRange', () => {
  let component: ManageSensorRange;
  let fixture: ComponentFixture<ManageSensorRange>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageSensorRange]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageSensorRange);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
