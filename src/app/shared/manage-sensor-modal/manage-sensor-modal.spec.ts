import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageSensorModal } from './manage-sensor-modal';

describe('ManageSensorModal', () => {
  let component: ManageSensorModal;
  let fixture: ComponentFixture<ManageSensorModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageSensorModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageSensorModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
