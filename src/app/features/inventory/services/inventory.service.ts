import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Inventory } from "../models/inventory.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class InventoryService {

    private apiUrl = environment.apiUrl + "/inventory";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Inventory[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Inventory[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Inventory> {
        return this.http.get<Inventory>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Inventory>): Observable<Inventory> {
        return this.http.post<Inventory>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Inventory>): Observable<Inventory> {
        return this.http.put<Inventory>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Inventory>): Observable<Inventory> {
        return this.http.patch<Inventory>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
