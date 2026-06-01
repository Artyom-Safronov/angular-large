import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ShippingProviders } from "../models/shipping-providers.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ShippingProvidersService {

    private apiUrl = environment.apiUrl + "/shipping-providers";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ShippingProviders[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ShippingProviders[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ShippingProviders> {
        return this.http.get<ShippingProviders>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ShippingProviders>): Observable<ShippingProviders> {
        return this.http.post<ShippingProviders>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ShippingProviders>): Observable<ShippingProviders> {
        return this.http.put<ShippingProviders>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ShippingProviders>): Observable<ShippingProviders> {
        return this.http.patch<ShippingProviders>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
