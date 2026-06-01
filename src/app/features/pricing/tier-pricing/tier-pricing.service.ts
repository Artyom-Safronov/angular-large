import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { TierPricing } from "../models/tier-pricing.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class TierPricingService {

    private apiUrl = environment.apiUrl + "/tier-pricing";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<TierPricing[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<TierPricing[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<TierPricing> {
        return this.http.get<TierPricing>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<TierPricing>): Observable<TierPricing> {
        return this.http.post<TierPricing>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<TierPricing>): Observable<TierPricing> {
        return this.http.put<TierPricing>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<TierPricing>): Observable<TierPricing> {
        return this.http.patch<TierPricing>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
