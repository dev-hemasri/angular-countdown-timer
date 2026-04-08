# angular-countdown-timer
Angular countdown timer component - 6crickets interview

# Angular Countdown Timer
Angular component that fetches a deadline from `/api/deadline` and displays
a live countdown timer updated every second.

## How to run

1. Copy the files into your Angular project
2. Register `MockDeadlineInterceptor` in `app.config.ts` for local development
3. Add `<app-deadline>` to any template

## Files

- `deadline.service.ts` — fetches and caches the deadline via HTTP
- `deadline.component.ts` — countdown logic using RxJS timer
- `deadline.component.html` — template
- `deadline.component.css` — styles
- `mock-deadline.interceptor.ts` — mocks the API for local dev
- `app.config.ts` — registers the interceptor
