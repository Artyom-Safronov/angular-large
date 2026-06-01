import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { PaymentDetail } from "../models/payment-detail.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class PaymentDetailService {

    private apiUrl = environment.apiUrl + "/payment-detail";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<PaymentDetail[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<PaymentDetail[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<PaymentDetail> {
        return this.http.get<PaymentDetail>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<PaymentDetail>): Observable<PaymentDetail> {
        return this.http.post<PaymentDetail>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<PaymentDetail>): Observable<PaymentDetail> {
        return this.http.put<PaymentDetail>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<PaymentDetail>): Observable<PaymentDetail> {
        return this.http.patch<PaymentDetail>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
