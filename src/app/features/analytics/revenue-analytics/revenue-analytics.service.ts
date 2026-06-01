import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { RevenueAnalytics } from "../models/revenue-analytics.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class RevenueAnalyticsService {

    private apiUrl = environment.apiUrl + "/revenue-analytics";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<RevenueAnalytics[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<RevenueAnalytics[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<RevenueAnalytics> {
        return this.http.get<RevenueAnalytics>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<RevenueAnalytics>): Observable<RevenueAnalytics> {
        return this.http.post<RevenueAnalytics>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<RevenueAnalytics>): Observable<RevenueAnalytics> {
        return this.http.put<RevenueAnalytics>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<RevenueAnalytics>): Observable<RevenueAnalytics> {
        return this.http.patch<RevenueAnalytics>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
