import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ClinicalLoginComponent } from './clinical-login.component';

describe('ClinicalLoginComponent', () => {
  let component: ClinicalLoginComponent;
  let fixture: ComponentFixture<ClinicalLoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClinicalLoginComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ClinicalLoginComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
