import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ProductDetail } from "../models/product-detail.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ProductDetailService {

    private apiUrl = environment.apiUrl + "/product-detail";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ProductDetail[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ProductDetail[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ProductDetail> {
        return this.http.get<ProductDetail>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ProductDetail>): Observable<ProductDetail> {
        return this.http.post<ProductDetail>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ProductDetail>): Observable<ProductDetail> {
        return this.http.put<ProductDetail>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ProductDetail>): Observable<ProductDetail> {
        return this.http.patch<ProductDetail>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
