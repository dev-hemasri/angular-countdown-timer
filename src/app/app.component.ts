import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DeadlineComponent } from './feature/deadline/deadline.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,DeadlineComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'deadline-timer';
}
