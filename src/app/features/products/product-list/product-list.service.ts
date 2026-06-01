import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ProductList } from "../models/product-list.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ProductListService {

    private apiUrl = environment.apiUrl + "/product-list";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ProductList[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ProductList[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ProductList> {
        return this.http.get<ProductList>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ProductList>): Observable<ProductList> {
        return this.http.post<ProductList>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ProductList>): Observable<ProductList> {
        return this.http.put<ProductList>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ProductList>): Observable<ProductList> {
        return this.http.patch<ProductList>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
