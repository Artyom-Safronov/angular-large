import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ProductVariants } from "../models/product-variants.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ProductVariantsService {

    private apiUrl = environment.apiUrl + "/product-variants";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ProductVariants[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ProductVariants[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ProductVariants> {
        return this.http.get<ProductVariants>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ProductVariants>): Observable<ProductVariants> {
        return this.http.post<ProductVariants>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ProductVariants>): Observable<ProductVariants> {
        return this.http.put<ProductVariants>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ProductVariants>): Observable<ProductVariants> {
        return this.http.patch<ProductVariants>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
