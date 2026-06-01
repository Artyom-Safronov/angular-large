import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Audit } from "../models/audit.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class AuditService {

    private apiUrl = environment.apiUrl + "/audit";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Audit[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Audit[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Audit> {
        return this.http.get<Audit>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Audit>): Observable<Audit> {
        return this.http.post<Audit>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Audit>): Observable<Audit> {
        return this.http.put<Audit>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Audit>): Observable<Audit> {
        return this.http.patch<Audit>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
