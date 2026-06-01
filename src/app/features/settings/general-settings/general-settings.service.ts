import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { GeneralSettings } from "../models/general-settings.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class GeneralSettingsService {

    private apiUrl = environment.apiUrl + "/general-settings";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<GeneralSettings[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<GeneralSettings[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<GeneralSettings> {
        return this.http.get<GeneralSettings>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<GeneralSettings>): Observable<GeneralSettings> {
        return this.http.post<GeneralSettings>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<GeneralSettings>): Observable<GeneralSettings> {
        return this.http.put<GeneralSettings>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<GeneralSettings>): Observable<GeneralSettings> {
        return this.http.patch<GeneralSettings>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
