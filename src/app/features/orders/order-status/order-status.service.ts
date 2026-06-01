import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { OrderStatus } from "../models/order-status.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class OrderStatusService {

    private apiUrl = environment.apiUrl + "/order-status";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<OrderStatus[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<OrderStatus[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<OrderStatus> {
        return this.http.get<OrderStatus>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<OrderStatus>): Observable<OrderStatus> {
        return this.http.post<OrderStatus>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<OrderStatus>): Observable<OrderStatus> {
        return this.http.put<OrderStatus>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<OrderStatus>): Observable<OrderStatus> {
        return this.http.patch<OrderStatus>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
