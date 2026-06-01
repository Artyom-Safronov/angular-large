import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { CategoryList } from "../models/category-list.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CategoryListService {

    private apiUrl = environment.apiUrl + "/category-list";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<CategoryList[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<CategoryList[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<CategoryList> {
        return this.http.get<CategoryList>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<CategoryList>): Observable<CategoryList> {
        return this.http.post<CategoryList>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<CategoryList>): Observable<CategoryList> {
        return this.http.put<CategoryList>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<CategoryList>): Observable<CategoryList> {
        return this.http.patch<CategoryList>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
