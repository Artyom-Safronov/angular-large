import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Products } from "../models/products.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class ProductsService {

    private apiUrl = environment.apiUrl + "/products";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Products[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Products[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Products> {
        return this.http.get<Products>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Products>): Observable<Products> {
        return this.http.post<Products>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Products>): Observable<Products> {
        return this.http.put<Products>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Products>): Observable<Products> {
        return this.http.patch<Products>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
