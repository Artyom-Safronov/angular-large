import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { OnboardingChecklist } from "../models/onboarding-checklist.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class OnboardingChecklistService {

    private apiUrl = environment.apiUrl + "/onboarding-checklist";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<OnboardingChecklist[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<OnboardingChecklist[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<OnboardingChecklist> {
        return this.http.get<OnboardingChecklist>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<OnboardingChecklist>): Observable<OnboardingChecklist> {
        return this.http.post<OnboardingChecklist>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<OnboardingChecklist>): Observable<OnboardingChecklist> {
        return this.http.put<OnboardingChecklist>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<OnboardingChecklist>): Observable<OnboardingChecklist> {
        return this.http.patch<OnboardingChecklist>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
