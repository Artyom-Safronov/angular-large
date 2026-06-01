import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ConversionAnalytics } from "../models/conversion-analytics.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ConversionAnalyticsService {

    private apiUrl = environment.apiUrl + "/conversion-analytics";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ConversionAnalytics[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ConversionAnalytics[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ConversionAnalytics> {
        return this.http.get<ConversionAnalytics>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ConversionAnalytics>): Observable<ConversionAnalytics> {
        return this.http.post<ConversionAnalytics>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ConversionAnalytics>): Observable<ConversionAnalytics> {
        return this.http.put<ConversionAnalytics>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ConversionAnalytics>): Observable<ConversionAnalytics> {
        return this.http.patch<ConversionAnalytics>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
