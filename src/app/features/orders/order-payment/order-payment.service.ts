import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { OrderPayment } from "../models/order-payment.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class OrderPaymentService {

    private apiUrl = environment.apiUrl + "/order-payment";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<OrderPayment[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<OrderPayment[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<OrderPayment> {
        return this.http.get<OrderPayment>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<OrderPayment>): Observable<OrderPayment> {
        return this.http.post<OrderPayment>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<OrderPayment>): Observable<OrderPayment> {
        return this.http.put<OrderPayment>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<OrderPayment>): Observable<OrderPayment> {
        return this.http.patch<OrderPayment>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
