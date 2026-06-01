import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { SupplierProducts } from "../models/supplier-products.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class SupplierProductsService {

    private apiUrl = environment.apiUrl + "/supplier-products";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<SupplierProducts[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<SupplierProducts[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<SupplierProducts> {
        return this.http.get<SupplierProducts>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<SupplierProducts>): Observable<SupplierProducts> {
        return this.http.post<SupplierProducts>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<SupplierProducts>): Observable<SupplierProducts> {
        return this.http.put<SupplierProducts>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<SupplierProducts>): Observable<SupplierProducts> {
        return this.http.patch<SupplierProducts>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
