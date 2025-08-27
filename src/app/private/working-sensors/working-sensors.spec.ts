import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkingSensors } from './working-sensors';

describe('WorkingSensors', () => {
  let component: WorkingSensors;
  let fixture: ComponentFixture<WorkingSensors>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkingSensors]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WorkingSensors);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
