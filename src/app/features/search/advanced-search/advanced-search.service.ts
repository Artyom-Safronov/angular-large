import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { AdvancedSearch } from "../models/advanced-search.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class AdvancedSearchService {

    private apiUrl = environment.apiUrl + "/advanced-search";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<AdvancedSearch[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<AdvancedSearch[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<AdvancedSearch> {
        return this.http.get<AdvancedSearch>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<AdvancedSearch>): Observable<AdvancedSearch> {
        return this.http.post<AdvancedSearch>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<AdvancedSearch>): Observable<AdvancedSearch> {
        return this.http.put<AdvancedSearch>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<AdvancedSearch>): Observable<AdvancedSearch> {
        return this.http.patch<AdvancedSearch>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
