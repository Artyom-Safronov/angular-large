import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { OrderCreate } from "../models/order-create.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class OrderCreateService {

    private apiUrl = environment.apiUrl + "/order-create";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<OrderCreate[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<OrderCreate[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<OrderCreate> {
        return this.http.get<OrderCreate>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<OrderCreate>): Observable<OrderCreate> {
        return this.http.post<OrderCreate>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<OrderCreate>): Observable<OrderCreate> {
        return this.http.put<OrderCreate>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<OrderCreate>): Observable<OrderCreate> {
        return this.http.patch<OrderCreate>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
