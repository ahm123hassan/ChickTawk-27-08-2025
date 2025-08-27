import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SensorHub } from './sensor-hub';

describe('SensorHub', () => {
  let component: SensorHub;
  let fixture: ComponentFixture<SensorHub>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SensorHub]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SensorHub);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
