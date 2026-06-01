import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { OrderHistory } from "../models/order-history.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class OrderHistoryService {

    private apiUrl = environment.apiUrl + "/order-history";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<OrderHistory[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<OrderHistory[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<OrderHistory> {
        return this.http.get<OrderHistory>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<OrderHistory>): Observable<OrderHistory> {
        return this.http.post<OrderHistory>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<OrderHistory>): Observable<OrderHistory> {
        return this.http.put<OrderHistory>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<OrderHistory>): Observable<OrderHistory> {
        return this.http.patch<OrderHistory>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
