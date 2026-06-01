import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ProductInventory } from "../models/product-inventory.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ProductInventoryService {

    private apiUrl = environment.apiUrl + "/product-inventory";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ProductInventory[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ProductInventory[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ProductInventory> {
        return this.http.get<ProductInventory>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ProductInventory>): Observable<ProductInventory> {
        return this.http.post<ProductInventory>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ProductInventory>): Observable<ProductInventory> {
        return this.http.put<ProductInventory>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ProductInventory>): Observable<ProductInventory> {
        return this.http.patch<ProductInventory>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
