import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { CategoryAttributes } from "../models/category-attributes.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CategoryAttributesService {

    private apiUrl = environment.apiUrl + "/category-attributes";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<CategoryAttributes[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<CategoryAttributes[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<CategoryAttributes> {
        return this.http.get<CategoryAttributes>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<CategoryAttributes>): Observable<CategoryAttributes> {
        return this.http.post<CategoryAttributes>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<CategoryAttributes>): Observable<CategoryAttributes> {
        return this.http.put<CategoryAttributes>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<CategoryAttributes>): Observable<CategoryAttributes> {
        return this.http.patch<CategoryAttributes>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
