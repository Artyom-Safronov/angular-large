import { Injectable } from "@angular/core";
import {
    HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpErrorResponse
} from "@angular/common/http";
import { Observable, throwError } from "rxjs";
import { catchError } from "rxjs/operators";
import { Router } from "@angular/router";

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
    constructor(private router: Router) {}

    intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
        return next.handle(req).pipe(
            catchError((error: HttpErrorResponse) => {
                if (error.status === 401) {
                    this.router.navigate(["/auth/login"]);
                } else if (error.status === 403) {
                    this.router.navigate(["/403"]);
                } else if (error.status === 404) {
                    this.router.navigate(["/404"]);
                }
                return throwError(() => error);
            })
        );
    }
}
