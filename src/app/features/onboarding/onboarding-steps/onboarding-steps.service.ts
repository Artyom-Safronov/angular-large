import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { OnboardingSteps } from "../models/onboarding-steps.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class OnboardingStepsService {

    private apiUrl = environment.apiUrl + "/onboarding-steps";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<OnboardingSteps[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<OnboardingSteps[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<OnboardingSteps> {
        return this.http.get<OnboardingSteps>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<OnboardingSteps>): Observable<OnboardingSteps> {
        return this.http.post<OnboardingSteps>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<OnboardingSteps>): Observable<OnboardingSteps> {
        return this.http.put<OnboardingSteps>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<OnboardingSteps>): Observable<OnboardingSteps> {
        return this.http.patch<OnboardingSteps>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
