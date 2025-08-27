import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageSensorHubTemplate } from './manage-sensor-hub-template';

describe('ManageSensorHubTemplate', () => {
  let component: ManageSensorHubTemplate;
  let fixture: ComponentFixture<ManageSensorHubTemplate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageSensorHubTemplate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageSensorHubTemplate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
