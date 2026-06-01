import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ShippingReport } from "../models/shipping-report.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ShippingReportService {

    private apiUrl = environment.apiUrl + "/shipping-report";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ShippingReport[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ShippingReport[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ShippingReport> {
        return this.http.get<ShippingReport>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ShippingReport>): Observable<ShippingReport> {
        return this.http.post<ShippingReport>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ShippingReport>): Observable<ShippingReport> {
        return this.http.put<ShippingReport>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ShippingReport>): Observable<ShippingReport> {
        return this.http.patch<ShippingReport>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
