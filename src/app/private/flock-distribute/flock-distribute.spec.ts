import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlockDistribute } from './flock-distribute';

describe('FlockDistribute', () => {
  let component: FlockDistribute;
  let fixture: ComponentFixture<FlockDistribute>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlockDistribute]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlockDistribute);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
