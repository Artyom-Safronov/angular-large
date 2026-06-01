import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { SecuritySettings } from "../models/security-settings.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class SecuritySettingsService {

    private apiUrl = environment.apiUrl + "/security-settings";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<SecuritySettings[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<SecuritySettings[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<SecuritySettings> {
        return this.http.get<SecuritySettings>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<SecuritySettings>): Observable<SecuritySettings> {
        return this.http.post<SecuritySettings>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<SecuritySettings>): Observable<SecuritySettings> {
        return this.http.put<SecuritySettings>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<SecuritySettings>): Observable<SecuritySettings> {
        return this.http.patch<SecuritySettings>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
