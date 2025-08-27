import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageDeviceTemplate } from './manage-device-template';

describe('ManageDeviceTemplate', () => {
  let component: ManageDeviceTemplate;
  let fixture: ComponentFixture<ManageDeviceTemplate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageDeviceTemplate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageDeviceTemplate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
