import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { InventoryReport } from "../models/inventory-report.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class InventoryReportService {

    private apiUrl = environment.apiUrl + "/inventory-report";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<InventoryReport[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<InventoryReport[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<InventoryReport> {
        return this.http.get<InventoryReport>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<InventoryReport>): Observable<InventoryReport> {
        return this.http.post<InventoryReport>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<InventoryReport>): Observable<InventoryReport> {
        return this.http.put<InventoryReport>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<InventoryReport>): Observable<InventoryReport> {
        return this.http.patch<InventoryReport>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
