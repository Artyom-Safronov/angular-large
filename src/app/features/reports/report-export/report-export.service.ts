import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ReportExport } from "../models/report-export.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ReportExportService {

    private apiUrl = environment.apiUrl + "/report-export";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ReportExport[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ReportExport[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ReportExport> {
        return this.http.get<ReportExport>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ReportExport>): Observable<ReportExport> {
        return this.http.post<ReportExport>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ReportExport>): Observable<ReportExport> {
        return this.http.put<ReportExport>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ReportExport>): Observable<ReportExport> {
        return this.http.patch<ReportExport>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
