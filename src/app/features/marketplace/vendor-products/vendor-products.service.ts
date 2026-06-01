import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { VendorProducts } from "../models/vendor-products.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class VendorProductsService {

    private apiUrl = environment.apiUrl + "/vendor-products";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<VendorProducts[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<VendorProducts[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<VendorProducts> {
        return this.http.get<VendorProducts>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<VendorProducts>): Observable<VendorProducts> {
        return this.http.post<VendorProducts>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<VendorProducts>): Observable<VendorProducts> {
        return this.http.put<VendorProducts>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<VendorProducts>): Observable<VendorProducts> {
        return this.http.patch<VendorProducts>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
