import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { CategoryTree } from "../models/category-tree.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CategoryTreeService {

    private apiUrl = environment.apiUrl + "/category-tree";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<CategoryTree[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<CategoryTree[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<CategoryTree> {
        return this.http.get<CategoryTree>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<CategoryTree>): Observable<CategoryTree> {
        return this.http.post<CategoryTree>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<CategoryTree>): Observable<CategoryTree> {
        return this.http.put<CategoryTree>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<CategoryTree>): Observable<CategoryTree> {
        return this.http.patch<CategoryTree>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
