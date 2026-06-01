import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { CustomerAnalytics } from "../models/customer-analytics.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CustomerAnalyticsService {

    private apiUrl = environment.apiUrl + "/customer-analytics";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<CustomerAnalytics[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<CustomerAnalytics[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<CustomerAnalytics> {
        return this.http.get<CustomerAnalytics>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<CustomerAnalytics>): Observable<CustomerAnalytics> {
        return this.http.post<CustomerAnalytics>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<CustomerAnalytics>): Observable<CustomerAnalytics> {
        return this.http.put<CustomerAnalytics>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<CustomerAnalytics>): Observable<CustomerAnalytics> {
        return this.http.patch<CustomerAnalytics>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
