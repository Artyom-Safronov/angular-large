import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { UserExport } from "../models/user-export.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class UserExportService {

    private apiUrl = environment.apiUrl + "/user-export";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<UserExport[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<UserExport[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<UserExport> {
        return this.http.get<UserExport>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<UserExport>): Observable<UserExport> {
        return this.http.post<UserExport>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<UserExport>): Observable<UserExport> {
        return this.http.put<UserExport>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<UserExport>): Observable<UserExport> {
        return this.http.patch<UserExport>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
