import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageSensorType } from './manage-sensor-type';

describe('ManageSensorType', () => {
  let component: ManageSensorType;
  let fixture: ComponentFixture<ManageSensorType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageSensorType]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageSensorType);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
