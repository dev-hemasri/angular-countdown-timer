import { Component, ChangeDetectionStrategy, OnInit, DestroyRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeadlineService } from '../../core/services/deadline.service';
import { Observable, timer } from 'rxjs';
import { switchMap, map } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

// Use a wrapper object so 0 is never falsy in the template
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

  countdown$!: Observable<CountdownState>; // object, never falsy
  error = false;

  private destroyRef = inject(DestroyRef);

  constructor(private deadlineService: DeadlineService) {}

  ngOnInit(): void {
    this.countdown$ = this.deadlineService.getDeadline().pipe(
      switchMap((deadline: Date) =>
        timer(0, 1000).pipe(
          map(() => ({
            seconds: Math.max(0, Math.floor((deadline.getTime() - Date.now()) / 1000))
          }))  // ← wrap in object, so { seconds: 0 } is truthy
        )
      ),
      takeUntilDestroyed(this.destroyRef)
    );
  }
}