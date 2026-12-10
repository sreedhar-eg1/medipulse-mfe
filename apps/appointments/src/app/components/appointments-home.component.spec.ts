import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppointmentsHomeComponent } from './appointments-home.component';

describe('AppointmentsHomeComponent', () => {
  let component: AppointmentsHomeComponent;
  let fixture: ComponentFixture<AppointmentsHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppointmentsHomeComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(AppointmentsHomeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
