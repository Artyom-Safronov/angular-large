import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ShipmentDetail } from "../models/shipment-detail.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ShipmentDetailService {

    private apiUrl = environment.apiUrl + "/shipment-detail";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ShipmentDetail[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ShipmentDetail[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ShipmentDetail> {
        return this.http.get<ShipmentDetail>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ShipmentDetail>): Observable<ShipmentDetail> {
        return this.http.post<ShipmentDetail>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ShipmentDetail>): Observable<ShipmentDetail> {
        return this.http.put<ShipmentDetail>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ShipmentDetail>): Observable<ShipmentDetail> {
        return this.http.patch<ShipmentDetail>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
