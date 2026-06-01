import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ShippingMethods } from "../models/shipping-methods.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ShippingMethodsService {

    private apiUrl = environment.apiUrl + "/shipping-methods";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ShippingMethods[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ShippingMethods[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ShippingMethods> {
        return this.http.get<ShippingMethods>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ShippingMethods>): Observable<ShippingMethods> {
        return this.http.post<ShippingMethods>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ShippingMethods>): Observable<ShippingMethods> {
        return this.http.put<ShippingMethods>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ShippingMethods>): Observable<ShippingMethods> {
        return this.http.patch<ShippingMethods>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
