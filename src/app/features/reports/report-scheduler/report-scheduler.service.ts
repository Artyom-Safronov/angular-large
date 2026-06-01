import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ReportScheduler } from "../models/report-scheduler.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ReportSchedulerService {

    private apiUrl = environment.apiUrl + "/report-scheduler";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ReportScheduler[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ReportScheduler[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ReportScheduler> {
        return this.http.get<ReportScheduler>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ReportScheduler>): Observable<ReportScheduler> {
        return this.http.post<ReportScheduler>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ReportScheduler>): Observable<ReportScheduler> {
        return this.http.put<ReportScheduler>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ReportScheduler>): Observable<ReportScheduler> {
        return this.http.patch<ReportScheduler>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
