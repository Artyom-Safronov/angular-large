import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { Categories } from "../models/categories.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class CategoriesService {

    private apiUrl = environment.apiUrl + "/categories";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<Categories[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<Categories[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<Categories> {
        return this.http.get<Categories>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<Categories>): Observable<Categories> {
        return this.http.post<Categories>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<Categories>): Observable<Categories> {
        return this.http.put<Categories>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<Categories>): Observable<Categories> {
        return this.http.patch<Categories>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
