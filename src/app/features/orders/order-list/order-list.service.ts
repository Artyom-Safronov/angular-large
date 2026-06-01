import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { OrderList } from "../models/order-list.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class OrderListService {

    private apiUrl = environment.apiUrl + "/order-list";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<OrderList[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<OrderList[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<OrderList> {
        return this.http.get<OrderList>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<OrderList>): Observable<OrderList> {
        return this.http.post<OrderList>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<OrderList>): Observable<OrderList> {
        return this.http.put<OrderList>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<OrderList>): Observable<OrderList> {
        return this.http.patch<OrderList>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
