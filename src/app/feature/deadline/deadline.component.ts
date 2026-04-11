import { Component, ChangeDetectionStrategy, OnInit, DestroyRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeadlineService } from '../../core/services/deadline.service';
import { Observable, timer } from 'rxjs';
import { switchMap, map, takeWhile } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

interface CountdownState {
  seconds: number;
}
@Component({
  selector: 'app-deadline',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './deadline.component.html',
  styleUrls: ['./deadline.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DeadlineComponent implements OnInit {

  countdown$!: Observable<CountdownState>; 
  error = false;

  private destroyRef = inject(DestroyRef);

  constructor(private deadlineService: DeadlineService) {}

  ngOnInit(): void {
  this.countdown$ = this.deadlineService.getDeadline().pipe(

    switchMap((deadline: Date | null) => {
      if (!deadline) {
        this.error = true;
        return timer(0).pipe(
          map(() => ({ seconds: 0 }))
        );
      }
      return timer(0, 1000).pipe(
        map(() => ({
          seconds: Math.max(
            0,
            Math.floor((deadline.getTime() - Date.now()) / 1000)
          )
        })),
        
        // emits last value (0) then completes
        takeWhile(state => state.seconds > 0, true)
      );
    }),

    takeUntilDestroyed(this.destroyRef)
  );
}
reload() {
  this.error = false;
  this.ngOnInit(); 
}
formatTime(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  return [
    hrs.toString().padStart(2, '0'),
    mins.toString().padStart(2, '0'),
    secs.toString().padStart(2, '0')
  ].join(':');
}
}