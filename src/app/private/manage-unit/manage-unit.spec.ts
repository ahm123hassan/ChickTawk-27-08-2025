import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageUnit } from './manage-unit';

describe('ManageUnit', () => {
  let component: ManageUnit;
  let fixture: ComponentFixture<ManageUnit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageUnit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageUnit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
