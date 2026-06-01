import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { TaxSettings } from "../models/tax-settings.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class TaxSettingsService {

    private apiUrl = environment.apiUrl + "/tax-settings";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<TaxSettings[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<TaxSettings[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<TaxSettings> {
        return this.http.get<TaxSettings>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<TaxSettings>): Observable<TaxSettings> {
        return this.http.post<TaxSettings>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<TaxSettings>): Observable<TaxSettings> {
        return this.http.put<TaxSettings>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<TaxSettings>): Observable<TaxSettings> {
        return this.http.patch<TaxSettings>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
