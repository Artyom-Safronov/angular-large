import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Reports } from "../models/reports.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ReportsService {

    private apiUrl = environment.apiUrl + "/reports";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Reports[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Reports[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Reports> {
        return this.http.get<Reports>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Reports>): Observable<Reports> {
        return this.http.post<Reports>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Reports>): Observable<Reports> {
        return this.http.put<Reports>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Reports>): Observable<Reports> {
        return this.http.patch<Reports>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
