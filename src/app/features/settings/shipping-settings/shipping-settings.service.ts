import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ShippingSettings } from "../models/shipping-settings.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ShippingSettingsService {

    private apiUrl = environment.apiUrl + "/shipping-settings";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ShippingSettings[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ShippingSettings[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ShippingSettings> {
        return this.http.get<ShippingSettings>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ShippingSettings>): Observable<ShippingSettings> {
        return this.http.post<ShippingSettings>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ShippingSettings>): Observable<ShippingSettings> {
        return this.http.put<ShippingSettings>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ShippingSettings>): Observable<ShippingSettings> {
        return this.http.patch<ShippingSettings>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
