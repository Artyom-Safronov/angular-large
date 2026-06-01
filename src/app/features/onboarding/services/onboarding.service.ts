import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Onboarding } from "../models/onboarding.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class OnboardingService {

    private apiUrl = environment.apiUrl + "/onboarding";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Onboarding[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Onboarding[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Onboarding> {
        return this.http.get<Onboarding>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Onboarding>): Observable<Onboarding> {
        return this.http.post<Onboarding>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Onboarding>): Observable<Onboarding> {
        return this.http.put<Onboarding>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Onboarding>): Observable<Onboarding> {
        return this.http.patch<Onboarding>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
