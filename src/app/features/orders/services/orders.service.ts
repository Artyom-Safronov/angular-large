import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Orders } from "../models/orders.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class OrdersService {

    private apiUrl = environment.apiUrl + "/orders";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Orders[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Orders[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Orders> {
        return this.http.get<Orders>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Orders>): Observable<Orders> {
        return this.http.post<Orders>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Orders>): Observable<Orders> {
        return this.http.put<Orders>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Orders>): Observable<Orders> {
        return this.http.patch<Orders>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
