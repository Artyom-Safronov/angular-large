import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ChangeHistory } from "../models/change-history.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ChangeHistoryService {

    private apiUrl = environment.apiUrl + "/change-history";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ChangeHistory[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ChangeHistory[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ChangeHistory> {
        return this.http.get<ChangeHistory>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ChangeHistory>): Observable<ChangeHistory> {
        return this.http.post<ChangeHistory>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ChangeHistory>): Observable<ChangeHistory> {
        return this.http.put<ChangeHistory>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ChangeHistory>): Observable<ChangeHistory> {
        return this.http.patch<ChangeHistory>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
