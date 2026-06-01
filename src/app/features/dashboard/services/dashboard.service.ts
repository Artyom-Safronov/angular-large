import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Dashboard } from "../models/dashboard.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class DashboardService {

    private apiUrl = environment.apiUrl + "/dashboard";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Dashboard[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Dashboard[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Dashboard> {
        return this.http.get<Dashboard>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Dashboard>): Observable<Dashboard> {
        return this.http.post<Dashboard>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Dashboard>): Observable<Dashboard> {
        return this.http.put<Dashboard>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Dashboard>): Observable<Dashboard> {
        return this.http.patch<Dashboard>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
