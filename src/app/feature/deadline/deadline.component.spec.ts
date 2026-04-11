import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeadlineComponent } from './deadline.component';
import { DeadlineService } from '../../core/services/deadline.service';
import { of } from 'rxjs';

describe('DeadlineComponent', () => {
  let component: DeadlineComponent;
  let fixture: ComponentFixture<DeadlineComponent>;
  let mockService: jasmine.SpyObj<DeadlineService>;

  beforeEach(async () => {
    mockService = jasmine.createSpyObj('DeadlineService', ['getDeadline']);

    await TestBed.configureTestingModule({
      imports: [DeadlineComponent],
      providers: [
        { provide: DeadlineService, useValue: mockService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DeadlineComponent);
    component = fixture.componentInstance;
  });

  // ✅ 1. Component creation
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // ✅ 2. Countdown should emit values
  it('should initialize countdown with valid deadline', (done) => {
    const futureDate = new Date(Date.now() + 5000);
    mockService.getDeadline.and.returnValue(of(futureDate));

    component.ngOnInit();

    component.countdown$.subscribe((state) => {
      expect(state.seconds).toBeGreaterThanOrEqual(0);
      done();
    });
  });

  // ✅ 3. Error handling
  it('should set error true when deadline is null', (done) => {
    mockService.getDeadline.and.returnValue(of(null));

    component.ngOnInit();

    component.countdown$.subscribe(() => {
      expect(component.error).toBeTrue();
      done();
    });
  });

  // ✅ 4. formatTime function
  it('should format seconds to HH:MM:SS', () => {
    const result = component.formatTime(3661);
    expect(result).toBe('01:01:01');
  });

});