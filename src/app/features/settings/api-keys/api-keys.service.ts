import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ApiKeys } from "../models/api-keys.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ApiKeysService {

    private apiUrl = environment.apiUrl + "/api-keys";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ApiKeys[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ApiKeys[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ApiKeys> {
        return this.http.get<ApiKeys>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ApiKeys>): Observable<ApiKeys> {
        return this.http.post<ApiKeys>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ApiKeys>): Observable<ApiKeys> {
        return this.http.put<ApiKeys>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ApiKeys>): Observable<ApiKeys> {
        return this.http.patch<ApiKeys>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
