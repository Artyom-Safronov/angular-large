import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { StockAdjustments } from "../models/stock-adjustments.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class StockAdjustmentsService {

    private apiUrl = environment.apiUrl + "/stock-adjustments";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<StockAdjustments[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<StockAdjustments[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<StockAdjustments> {
        return this.http.get<StockAdjustments>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<StockAdjustments>): Observable<StockAdjustments> {
        return this.http.post<StockAdjustments>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<StockAdjustments>): Observable<StockAdjustments> {
        return this.http.put<StockAdjustments>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<StockAdjustments>): Observable<StockAdjustments> {
        return this.http.patch<StockAdjustments>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
