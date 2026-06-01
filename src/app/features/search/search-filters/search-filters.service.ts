import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { SearchFilters } from "../models/search-filters.model";
import { environment } from "@environments/environment";

@Injectable({
    providedIn: "root"
})
export class SearchFiltersService {

    private apiUrl = environment.apiUrl + "/search-filters";

    constructor(private http: HttpClient) {}

    getAll(params?: Record<string, string>): Observable<SearchFilters[]> {
        const httpParams = params ? new HttpParams({ fromObject: params }) : undefined;
        return this.http.get<SearchFilters[]>(this.apiUrl, { params: httpParams });
    }

    getById(id: string | number): Observable<SearchFilters> {
        return this.http.get<SearchFilters>(`${this.apiUrl}/${id}`);
    }

    create(data: Partial<SearchFilters>): Observable<SearchFilters> {
        return this.http.post<SearchFilters>(this.apiUrl, data);
    }

    update(id: string | number, data: Partial<SearchFilters>): Observable<SearchFilters> {
        return this.http.put<SearchFilters>(`${this.apiUrl}/${id}`, data);
    }

    patch(id: string | number, data: Partial<SearchFilters>): Observable<SearchFilters> {
        return this.http.patch<SearchFilters>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
