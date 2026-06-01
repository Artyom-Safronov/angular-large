import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Shipping } from "../models/shipping.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ShippingService {

    private apiUrl = environment.apiUrl + "/shipping";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Shipping[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Shipping[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Shipping> {
        return this.http.get<Shipping>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Shipping>): Observable<Shipping> {
        return this.http.post<Shipping>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Shipping>): Observable<Shipping> {
        return this.http.put<Shipping>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Shipping>): Observable<Shipping> {
        return this.http.patch<Shipping>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
