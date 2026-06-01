import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { PurchaseOrders } from "../models/purchase-orders.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class PurchaseOrdersService {

    private apiUrl = environment.apiUrl + "/purchase-orders";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<PurchaseOrders[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<PurchaseOrders[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<PurchaseOrders> {
        return this.http.get<PurchaseOrders>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<PurchaseOrders>): Observable<PurchaseOrders> {
        return this.http.post<PurchaseOrders>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<PurchaseOrders>): Observable<PurchaseOrders> {
        return this.http.put<PurchaseOrders>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<PurchaseOrders>): Observable<PurchaseOrders> {
        return this.http.patch<PurchaseOrders>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
