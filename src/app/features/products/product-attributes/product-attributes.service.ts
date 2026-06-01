import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ProductAttributes } from "../models/product-attributes.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ProductAttributesService {

    private apiUrl = environment.apiUrl + "/product-attributes";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ProductAttributes[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ProductAttributes[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ProductAttributes> {
        return this.http.get<ProductAttributes>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ProductAttributes>): Observable<ProductAttributes> {
        return this.http.post<ProductAttributes>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ProductAttributes>): Observable<ProductAttributes> {
        return this.http.put<ProductAttributes>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ProductAttributes>): Observable<ProductAttributes> {
        return this.http.patch<ProductAttributes>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
