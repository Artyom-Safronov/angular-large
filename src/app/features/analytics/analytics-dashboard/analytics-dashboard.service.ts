import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { AnalyticsDashboard } from "../models/analytics-dashboard.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class AnalyticsDashboardService {

    private apiUrl = environment.apiUrl + "/analytics-dashboard";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<AnalyticsDashboard[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<AnalyticsDashboard[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<AnalyticsDashboard> {
        return this.http.get<AnalyticsDashboard>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<AnalyticsDashboard>): Observable<AnalyticsDashboard> {
        return this.http.post<AnalyticsDashboard>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<AnalyticsDashboard>): Observable<AnalyticsDashboard> {
        return this.http.put<AnalyticsDashboard>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<AnalyticsDashboard>): Observable<AnalyticsDashboard> {
        return this.http.patch<AnalyticsDashboard>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
