import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { InventoryDetail } from "../models/inventory-detail.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class InventoryDetailService {

    private apiUrl = environment.apiUrl + "/inventory-detail";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<InventoryDetail[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<InventoryDetail[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<InventoryDetail> {
        return this.http.get<InventoryDetail>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<InventoryDetail>): Observable<InventoryDetail> {
        return this.http.post<InventoryDetail>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<InventoryDetail>): Observable<InventoryDetail> {
        return this.http.put<InventoryDetail>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<InventoryDetail>): Observable<InventoryDetail> {
        return this.http.patch<InventoryDetail>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
