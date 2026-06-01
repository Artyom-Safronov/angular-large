import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { CustomerReport } from "../models/customer-report.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CustomerReportService {

    private apiUrl = environment.apiUrl + "/customer-report";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<CustomerReport[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<CustomerReport[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<CustomerReport> {
        return this.http.get<CustomerReport>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<CustomerReport>): Observable<CustomerReport> {
        return this.http.post<CustomerReport>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<CustomerReport>): Observable<CustomerReport> {
        return this.http.put<CustomerReport>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<CustomerReport>): Observable<CustomerReport> {
        return this.http.patch<CustomerReport>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
