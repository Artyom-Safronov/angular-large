import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { FinancialReport } from "../models/financial-report.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class FinancialReportService {

    private apiUrl = environment.apiUrl + "/financial-report";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<FinancialReport[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<FinancialReport[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<FinancialReport> {
        return this.http.get<FinancialReport>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<FinancialReport>): Observable<FinancialReport> {
        return this.http.post<FinancialReport>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<FinancialReport>): Observable<FinancialReport> {
        return this.http.put<FinancialReport>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<FinancialReport>): Observable<FinancialReport> {
        return this.http.patch<FinancialReport>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
