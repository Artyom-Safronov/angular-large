import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { ProductForm } from "../models/product-form.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ProductFormService {

    private apiUrl = environment.apiUrl + "/product-form";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<ProductForm[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<ProductForm[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<ProductForm> {
        return this.http.get<ProductForm>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<ProductForm>): Observable<ProductForm> {
        return this.http.post<ProductForm>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<ProductForm>): Observable<ProductForm> {
        return this.http.put<ProductForm>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<ProductForm>): Observable<ProductForm> {
        return this.http.patch<ProductForm>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
