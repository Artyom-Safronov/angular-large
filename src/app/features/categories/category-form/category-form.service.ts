import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { CategoryForm } from "../models/category-form.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CategoryFormService {

    private apiUrl = environment.apiUrl + "/category-form";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<CategoryForm[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<CategoryForm[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<CategoryForm> {
        return this.http.get<CategoryForm>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<CategoryForm>): Observable<CategoryForm> {
        return this.http.post<CategoryForm>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<CategoryForm>): Observable<CategoryForm> {
        return this.http.put<CategoryForm>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<CategoryForm>): Observable<CategoryForm> {
        return this.http.patch<CategoryForm>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
