import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { SalesReport } from "../models/sales-report.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class SalesReportService {

    private apiUrl = environment.apiUrl + "/sales-report";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<SalesReport[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<SalesReport[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<SalesReport> {
        return this.http.get<SalesReport>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<SalesReport>): Observable<SalesReport> {
        return this.http.post<SalesReport>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<SalesReport>): Observable<SalesReport> {
        return this.http.put<SalesReport>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<SalesReport>): Observable<SalesReport> {
        return this.http.patch<SalesReport>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
