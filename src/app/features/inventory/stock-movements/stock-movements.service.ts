import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { StockMovements } from "../models/stock-movements.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class StockMovementsService {

    private apiUrl = environment.apiUrl + "/stock-movements";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<StockMovements[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<StockMovements[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<StockMovements> {
        return this.http.get<StockMovements>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<StockMovements>): Observable<StockMovements> {
        return this.http.post<StockMovements>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<StockMovements>): Observable<StockMovements> {
        return this.http.put<StockMovements>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<StockMovements>): Observable<StockMovements> {
        return this.http.patch<StockMovements>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
