import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { TaxReport } from "../models/tax-report.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class TaxReportService {

    private apiUrl = environment.apiUrl + "/tax-report";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<TaxReport[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<TaxReport[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<TaxReport> {
        return this.http.get<TaxReport>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<TaxReport>): Observable<TaxReport> {
        return this.http.post<TaxReport>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<TaxReport>): Observable<TaxReport> {
        return this.http.put<TaxReport>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<TaxReport>): Observable<TaxReport> {
        return this.http.patch<TaxReport>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
