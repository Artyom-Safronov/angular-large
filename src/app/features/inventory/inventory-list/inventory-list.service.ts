import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { InventoryList } from "../models/inventory-list.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class InventoryListService {

    private apiUrl = environment.apiUrl + "/inventory-list";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<InventoryList[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<InventoryList[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<InventoryList> {
        return this.http.get<InventoryList>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<InventoryList>): Observable<InventoryList> {
        return this.http.post<InventoryList>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<InventoryList>): Observable<InventoryList> {
        return this.http.put<InventoryList>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<InventoryList>): Observable<InventoryList> {
        return this.http.patch<InventoryList>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
