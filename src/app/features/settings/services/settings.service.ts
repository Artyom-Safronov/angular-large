import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Settings } from "../models/settings.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class SettingsService {

    private apiUrl = environment.apiUrl + "/settings";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Settings[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Settings[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Settings> {
        return this.http.get<Settings>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Settings>): Observable<Settings> {
        return this.http.post<Settings>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Settings>): Observable<Settings> {
        return this.http.put<Settings>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Settings>): Observable<Settings> {
        return this.http.patch<Settings>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
