import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RemoteUnavailableComponent } from './remote-unavailable.component';

describe('RemoteUnavailableComponent', () => {
  let component: RemoteUnavailableComponent;
  let fixture: ComponentFixture<RemoteUnavailableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RemoteUnavailableComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(RemoteUnavailableComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
