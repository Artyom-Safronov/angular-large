import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ResetPassword } from "../models/reset-password.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ResetPasswordService {

    private apiUrl = environment.apiUrl + "/reset-password";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ResetPassword[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ResetPassword[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ResetPassword> {
        return this.http.get<ResetPassword>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ResetPassword>): Observable<ResetPassword> {
        return this.http.post<ResetPassword>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ResetPassword>): Observable<ResetPassword> {
        return this.http.put<ResetPassword>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ResetPassword>): Observable<ResetPassword> {
        return this.http.patch<ResetPassword>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
