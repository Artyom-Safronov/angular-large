import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { CategoryDetail } from "../models/category-detail.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CategoryDetailService {

    private apiUrl = environment.apiUrl + "/category-detail";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<CategoryDetail[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<CategoryDetail[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<CategoryDetail> {
        return this.http.get<CategoryDetail>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<CategoryDetail>): Observable<CategoryDetail> {
        return this.http.post<CategoryDetail>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<CategoryDetail>): Observable<CategoryDetail> {
        return this.http.put<CategoryDetail>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<CategoryDetail>): Observable<CategoryDetail> {
        return this.http.patch<CategoryDetail>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
