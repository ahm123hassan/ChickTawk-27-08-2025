import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageSensorTemplate } from './manage-sensor-template';

describe('ManageSensorTemplate', () => {
  let component: ManageSensorTemplate;
  let fixture: ComponentFixture<ManageSensorTemplate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageSensorTemplate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageSensorTemplate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
