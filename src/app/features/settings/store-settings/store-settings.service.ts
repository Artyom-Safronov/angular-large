import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { StoreSettings } from "../models/store-settings.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class StoreSettingsService {

    private apiUrl = environment.apiUrl + "/store-settings";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<StoreSettings[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<StoreSettings[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<StoreSettings> {
        return this.http.get<StoreSettings>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<StoreSettings>): Observable<StoreSettings> {
        return this.http.post<StoreSettings>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<StoreSettings>): Observable<StoreSettings> {
        return this.http.put<StoreSettings>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<StoreSettings>): Observable<StoreSettings> {
        return this.http.patch<StoreSettings>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
