import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { StockCount } from "../models/stock-count.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class StockCountService {

    private apiUrl = environment.apiUrl + "/stock-count";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<StockCount[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<StockCount[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<StockCount> {
        return this.http.get<StockCount>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<StockCount>): Observable<StockCount> {
        return this.http.post<StockCount>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<StockCount>): Observable<StockCount> {
        return this.http.put<StockCount>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<StockCount>): Observable<StockCount> {
        return this.http.patch<StockCount>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
