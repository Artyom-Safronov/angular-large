import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { CustomerOrders } from "../models/customer-orders.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CustomerOrdersService {

    private apiUrl = environment.apiUrl + "/customer-orders";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<CustomerOrders[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<CustomerOrders[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<CustomerOrders> {
        return this.http.get<CustomerOrders>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<CustomerOrders>): Observable<CustomerOrders> {
        return this.http.post<CustomerOrders>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<CustomerOrders>): Observable<CustomerOrders> {
        return this.http.put<CustomerOrders>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<CustomerOrders>): Observable<CustomerOrders> {
        return this.http.patch<CustomerOrders>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
