import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlockInitialize } from './flock-initialize';

describe('FlockInitialize', () => {
  let component: FlockInitialize;
  let fixture: ComponentFixture<FlockInitialize>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlockInitialize]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlockInitialize);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
