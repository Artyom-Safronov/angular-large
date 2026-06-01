import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ForgotPassword } from "../models/forgot-password.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ForgotPasswordService {

    private apiUrl = environment.apiUrl + "/forgot-password";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ForgotPassword[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ForgotPassword[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ForgotPassword> {
        return this.http.get<ForgotPassword>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ForgotPassword>): Observable<ForgotPassword> {
        return this.http.post<ForgotPassword>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ForgotPassword>): Observable<ForgotPassword> {
        return this.http.put<ForgotPassword>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ForgotPassword>): Observable<ForgotPassword> {
        return this.http.patch<ForgotPassword>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
