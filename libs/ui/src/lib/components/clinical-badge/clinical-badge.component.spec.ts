import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ClinicalBadgeComponent } from './clinical-badge.component';

describe('ClinicalBadgeComponent', () => {
  let component: ClinicalBadgeComponent;
  let fixture: ComponentFixture<ClinicalBadgeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClinicalBadgeComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ClinicalBadgeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
