import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, shareReplay, catchError } from 'rxjs';
import { of } from 'rxjs';

export interface DeadlineResponse {
  secondsLeft: number;
}

@Injectable({
  providedIn: 'root'
})
export class DeadlineService {
  constructor(private http: HttpClient) {}

  getDeadline(): Observable<Date | null> {
    return this.http
      .get<DeadlineResponse>('/api/deadline')
      .pipe(
        map(({ secondsLeft }) => {
          // console.log('API response secondsLeft:', secondsLeft); 
          const deadlineDate = new Date();
          deadlineDate.setSeconds(deadlineDate.getSeconds() + secondsLeft);
          return deadlineDate;
        }),
        catchError((err) => {
          console.error('Deadline API error:', err);
          return of(null);
        }),
        shareReplay(1)
      );
  }
}