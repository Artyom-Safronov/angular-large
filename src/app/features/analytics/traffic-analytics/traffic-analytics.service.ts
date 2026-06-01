import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { TrafficAnalytics } from "../models/traffic-analytics.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class TrafficAnalyticsService {

    private apiUrl = environment.apiUrl + "/traffic-analytics";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<TrafficAnalytics[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<TrafficAnalytics[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<TrafficAnalytics> {
        return this.http.get<TrafficAnalytics>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<TrafficAnalytics>): Observable<TrafficAnalytics> {
        return this.http.post<TrafficAnalytics>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<TrafficAnalytics>): Observable<TrafficAnalytics> {
        return this.http.put<TrafficAnalytics>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<TrafficAnalytics>): Observable<TrafficAnalytics> {
        return this.http.patch<TrafficAnalytics>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
