import { TestBed } from '@angular/core/testing';
import { DeadlineService, DeadlineResponse } from './deadline.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

describe('DeadlineService', () => {
  let service: DeadlineService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [DeadlineService]
    });

    service = TestBed.inject(DeadlineService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should return a valid deadline date', () => {
    service.getDeadline().subscribe((result) => {
      expect(result).toBeInstanceOf(Date);
    });

    const req = httpMock.expectOne('/api/deadline');
    const mockResponse: DeadlineResponse = { secondsLeft: 10 };

    req.flush(mockResponse);
  });

  it('should return null on API error', () => {
    service.getDeadline().subscribe((result) => {
      expect(result).toBeNull();
    });

    const req = httpMock.expectOne('/api/deadline');
    req.error(new ErrorEvent('Network error'));
  });
});