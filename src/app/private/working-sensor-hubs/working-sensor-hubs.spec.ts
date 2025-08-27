import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkingSensorHubs } from './working-sensor-hubs';

describe('WorkingSensorHubs', () => {
  let component: WorkingSensorHubs;
  let fixture: ComponentFixture<WorkingSensorHubs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkingSensorHubs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WorkingSensorHubs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
