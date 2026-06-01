import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { PaymentSettings } from "../models/payment-settings.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class PaymentSettingsService {

    private apiUrl = environment.apiUrl + "/payment-settings";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<PaymentSettings[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<PaymentSettings[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<PaymentSettings> {
        return this.http.get<PaymentSettings>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<PaymentSettings>): Observable<PaymentSettings> {
        return this.http.post<PaymentSettings>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<PaymentSettings>): Observable<PaymentSettings> {
        return this.http.put<PaymentSettings>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<PaymentSettings>): Observable<PaymentSettings> {
        return this.http.patch<PaymentSettings>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
