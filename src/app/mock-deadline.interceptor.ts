import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';

@Injectable()
export class MockDeadlineInterceptor implements HttpInterceptor {

  private readonly DEADLINE = new Date(Date.now() +120 * 1000); // 120 seconds from now

  intercept(req: HttpRequest<any>, next: HttpHandler) {
    if (req.url === '/api/deadline') {
      const secondsLeft = Math.max(
        0,
        Math.floor((this.DEADLINE.getTime() - Date.now()) / 1000)
      );
      // console.log('Interceptor firing, secondsLeft:', secondsLeft); 
      return of(new HttpResponse({
        status: 200,
        body: { secondsLeft }
      }));
    }
    return next.handle(req);
  }
}