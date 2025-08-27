import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageSensorHubModal } from './manage-sensor-hub-modal';

describe('ManageSensorHubModal', () => {
  let component: ManageSensorHubModal;
  let fixture: ComponentFixture<ManageSensorHubModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageSensorHubModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageSensorHubModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
