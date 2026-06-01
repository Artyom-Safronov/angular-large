import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Warehouse } from "../models/warehouse.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class WarehouseService {

    private apiUrl = environment.apiUrl + "/warehouse";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Warehouse[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Warehouse[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Warehouse> {
        return this.http.get<Warehouse>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Warehouse>): Observable<Warehouse> {
        return this.http.post<Warehouse>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Warehouse>): Observable<Warehouse> {
        return this.http.put<Warehouse>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Warehouse>): Observable<Warehouse> {
        return this.http.patch<Warehouse>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
