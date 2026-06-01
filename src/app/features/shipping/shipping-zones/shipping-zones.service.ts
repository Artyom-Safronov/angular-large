import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ShippingZones } from "../models/shipping-zones.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ShippingZonesService {

    private apiUrl = environment.apiUrl + "/shipping-zones";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ShippingZones[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ShippingZones[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ShippingZones> {
        return this.http.get<ShippingZones>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ShippingZones>): Observable<ShippingZones> {
        return this.http.post<ShippingZones>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ShippingZones>): Observable<ShippingZones> {
        return this.http.put<ShippingZones>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ShippingZones>): Observable<ShippingZones> {
        return this.http.patch<ShippingZones>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
