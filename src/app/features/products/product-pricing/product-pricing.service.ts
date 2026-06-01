import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ProductPricing } from "../models/product-pricing.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ProductPricingService {

    private apiUrl = environment.apiUrl + "/product-pricing";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ProductPricing[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ProductPricing[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ProductPricing> {
        return this.http.get<ProductPricing>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ProductPricing>): Observable<ProductPricing> {
        return this.http.post<ProductPricing>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ProductPricing>): Observable<ProductPricing> {
        return this.http.put<ProductPricing>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ProductPricing>): Observable<ProductPricing> {
        return this.http.patch<ProductPricing>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
