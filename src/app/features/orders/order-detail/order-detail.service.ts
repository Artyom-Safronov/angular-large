import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { OrderDetail } from "../models/order-detail.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class OrderDetailService {

    private apiUrl = environment.apiUrl + "/order-detail";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<OrderDetail[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<OrderDetail[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<OrderDetail> {
        return this.http.get<OrderDetail>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<OrderDetail>): Observable<OrderDetail> {
        return this.http.post<OrderDetail>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<OrderDetail>): Observable<OrderDetail> {
        return this.http.put<OrderDetail>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<OrderDetail>): Observable<OrderDetail> {
        return this.http.patch<OrderDetail>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
