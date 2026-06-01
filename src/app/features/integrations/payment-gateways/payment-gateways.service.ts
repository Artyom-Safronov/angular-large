import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { PaymentGateways } from "../models/payment-gateways.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class PaymentGatewaysService {

    private apiUrl = environment.apiUrl + "/payment-gateways";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<PaymentGateways[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<PaymentGateways[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<PaymentGateways> {
        return this.http.get<PaymentGateways>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<PaymentGateways>): Observable<PaymentGateways> {
        return this.http.post<PaymentGateways>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<PaymentGateways>): Observable<PaymentGateways> {
        return this.http.put<PaymentGateways>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<PaymentGateways>): Observable<PaymentGateways> {
        return this.http.patch<PaymentGateways>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
