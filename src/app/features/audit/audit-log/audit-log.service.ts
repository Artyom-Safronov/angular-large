import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { AuditLog } from "../models/audit-log.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class AuditLogService {

    private apiUrl = environment.apiUrl + "/audit-log";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<AuditLog[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<AuditLog[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<AuditLog> {
        return this.http.get<AuditLog>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<AuditLog>): Observable<AuditLog> {
        return this.http.post<AuditLog>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<AuditLog>): Observable<AuditLog> {
        return this.http.put<AuditLog>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<AuditLog>): Observable<AuditLog> {
        return this.http.patch<AuditLog>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
