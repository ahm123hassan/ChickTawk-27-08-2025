import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardDetail } from './dashboard-detail';

describe('DashboardDetail', () => {
  let component: DashboardDetail;
  let fixture: ComponentFixture<DashboardDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
