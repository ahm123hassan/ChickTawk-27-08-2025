import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlockHarvest } from './flock-harvest';

describe('FlockHarvest', () => {
  let component: FlockHarvest;
  let fixture: ComponentFixture<FlockHarvest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlockHarvest]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlockHarvest);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
