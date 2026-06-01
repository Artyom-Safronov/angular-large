import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { OrderRefund } from "../models/order-refund.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class OrderRefundService {

    private apiUrl = environment.apiUrl + "/order-refund";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<OrderRefund[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<OrderRefund[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<OrderRefund> {
        return this.http.get<OrderRefund>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<OrderRefund>): Observable<OrderRefund> {
        return this.http.post<OrderRefund>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<OrderRefund>): Observable<OrderRefund> {
        return this.http.put<OrderRefund>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<OrderRefund>): Observable<OrderRefund> {
        return this.http.patch<OrderRefund>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
