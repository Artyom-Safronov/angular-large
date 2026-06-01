import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { FinanceReports } from "../models/finance-reports.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class FinanceReportsService {

    private apiUrl = environment.apiUrl + "/finance-reports";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<FinanceReports[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<FinanceReports[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<FinanceReports> {
        return this.http.get<FinanceReports>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<FinanceReports>): Observable<FinanceReports> {
        return this.http.post<FinanceReports>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<FinanceReports>): Observable<FinanceReports> {
        return this.http.put<FinanceReports>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<FinanceReports>): Observable<FinanceReports> {
        return this.http.patch<FinanceReports>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
