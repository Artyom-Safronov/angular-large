import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { SupplierOrders } from "../models/supplier-orders.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class SupplierOrdersService {

    private apiUrl = environment.apiUrl + "/supplier-orders";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<SupplierOrders[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<SupplierOrders[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<SupplierOrders> {
        return this.http.get<SupplierOrders>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<SupplierOrders>): Observable<SupplierOrders> {
        return this.http.post<SupplierOrders>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<SupplierOrders>): Observable<SupplierOrders> {
        return this.http.put<SupplierOrders>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<SupplierOrders>): Observable<SupplierOrders> {
        return this.http.patch<SupplierOrders>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
