import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ProductRelated } from "../models/product-related.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ProductRelatedService {

    private apiUrl = environment.apiUrl + "/product-related";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ProductRelated[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ProductRelated[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ProductRelated> {
        return this.http.get<ProductRelated>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ProductRelated>): Observable<ProductRelated> {
        return this.http.post<ProductRelated>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ProductRelated>): Observable<ProductRelated> {
        return this.http.put<ProductRelated>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ProductRelated>): Observable<ProductRelated> {
        return this.http.patch<ProductRelated>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
