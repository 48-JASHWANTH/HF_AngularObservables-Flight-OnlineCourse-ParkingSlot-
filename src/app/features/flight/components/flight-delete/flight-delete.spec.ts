import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlightDelete } from './flight-delete';

describe('FlightDelete', () => {
  let component: FlightDelete;
  let fixture: ComponentFixture<FlightDelete>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlightDelete]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlightDelete);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
