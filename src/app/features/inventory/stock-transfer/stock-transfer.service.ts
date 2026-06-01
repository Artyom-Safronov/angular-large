import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { StockTransfer } from "../models/stock-transfer.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class StockTransferService {

    private apiUrl = environment.apiUrl + "/stock-transfer";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<StockTransfer[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<StockTransfer[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<StockTransfer> {
        return this.http.get<StockTransfer>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<StockTransfer>): Observable<StockTransfer> {
        return this.http.post<StockTransfer>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<StockTransfer>): Observable<StockTransfer> {
        return this.http.put<StockTransfer>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<StockTransfer>): Observable<StockTransfer> {
        return this.http.patch<StockTransfer>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
