import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { StockAlerts } from "../models/stock-alerts.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class StockAlertsService {

    private apiUrl = environment.apiUrl + "/stock-alerts";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<StockAlerts[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<StockAlerts[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<StockAlerts> {
        return this.http.get<StockAlerts>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<StockAlerts>): Observable<StockAlerts> {
        return this.http.post<StockAlerts>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<StockAlerts>): Observable<StockAlerts> {
        return this.http.put<StockAlerts>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<StockAlerts>): Observable<StockAlerts> {
        return this.http.patch<StockAlerts>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
