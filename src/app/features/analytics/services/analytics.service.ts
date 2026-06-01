import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Analytics } from "../models/analytics.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class AnalyticsService {

    private apiUrl = environment.apiUrl + "/analytics";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Analytics[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Analytics[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Analytics> {
        return this.http.get<Analytics>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Analytics>): Observable<Analytics> {
        return this.http.post<Analytics>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Analytics>): Observable<Analytics> {
        return this.http.put<Analytics>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Analytics>): Observable<Analytics> {
        return this.http.patch<Analytics>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
