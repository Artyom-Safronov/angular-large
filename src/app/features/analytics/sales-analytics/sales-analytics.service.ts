import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { SalesAnalytics } from "../models/sales-analytics.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class SalesAnalyticsService {

    private apiUrl = environment.apiUrl + "/sales-analytics";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<SalesAnalytics[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<SalesAnalytics[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<SalesAnalytics> {
        return this.http.get<SalesAnalytics>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<SalesAnalytics>): Observable<SalesAnalytics> {
        return this.http.post<SalesAnalytics>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<SalesAnalytics>): Observable<SalesAnalytics> {
        return this.http.put<SalesAnalytics>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<SalesAnalytics>): Observable<SalesAnalytics> {
        return this.http.patch<SalesAnalytics>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
