import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ProductAnalytics } from "../models/product-analytics.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ProductAnalyticsService {

    private apiUrl = environment.apiUrl + "/product-analytics";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ProductAnalytics[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ProductAnalytics[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ProductAnalytics> {
        return this.http.get<ProductAnalytics>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ProductAnalytics>): Observable<ProductAnalytics> {
        return this.http.post<ProductAnalytics>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ProductAnalytics>): Observable<ProductAnalytics> {
        return this.http.put<ProductAnalytics>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ProductAnalytics>): Observable<ProductAnalytics> {
        return this.http.patch<ProductAnalytics>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
