import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { OrderShipping } from "../models/order-shipping.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class OrderShippingService {

    private apiUrl = environment.apiUrl + "/order-shipping";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<OrderShipping[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<OrderShipping[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<OrderShipping> {
        return this.http.get<OrderShipping>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<OrderShipping>): Observable<OrderShipping> {
        return this.http.post<OrderShipping>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<OrderShipping>): Observable<OrderShipping> {
        return this.http.put<OrderShipping>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<OrderShipping>): Observable<OrderShipping> {
        return this.http.patch<OrderShipping>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
