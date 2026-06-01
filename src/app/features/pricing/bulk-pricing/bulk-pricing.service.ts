import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { BulkPricing } from "../models/bulk-pricing.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class BulkPricingService {

    private apiUrl = environment.apiUrl + "/bulk-pricing";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<BulkPricing[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<BulkPricing[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<BulkPricing> {
        return this.http.get<BulkPricing>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<BulkPricing>): Observable<BulkPricing> {
        return this.http.post<BulkPricing>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<BulkPricing>): Observable<BulkPricing> {
        return this.http.put<BulkPricing>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<BulkPricing>): Observable<BulkPricing> {
        return this.http.patch<BulkPricing>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
